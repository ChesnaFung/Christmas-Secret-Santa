-- Secret Santa Christmas Tree App - Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor to set up tables, RLS, and secure RPCs.

create extension if not exists pgcrypto with schema extensions;

-- 1. Tables
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  budget text default '',
  host_pin_hash text not null,
  status text not null default 'collecting' check (status in ('collecting', 'drawn')),
  created_at timestamptz not null default now(),
  drawn_at timestamptz
);

create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  name text not null,
  ornament text not null,
  wish text not null,
  pin_hash text not null,
  assigned_to uuid references public.participants(id),
  created_at timestamptz not null default now()
);

create unique index if not exists participants_room_name_unique
  on public.participants (room_id, lower(trim(name)));

-- 2. Enable RLS (no direct public SELECT so wishes, PINs, and assignments stay private)
alter table public.rooms enable row level security;
alter table public.participants enable row level security;

-- 3. Helper to generate a 6-char room code
create or replace function public.generate_room_code()
returns text
language plpgsql
as $$
declare
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result text := '';
  i int;
begin
  for i in 1..6 loop
    result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
  end loop;
  return result;
end;
$$;

-- 4. RPC: Create Room
create or replace function public.create_room(
  p_title text,
  p_budget text default '',
  p_host_pin text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_code text;
  v_room public.rooms%rowtype;
begin
  if trim(coalesce(p_title, '')) = '' then
    raise exception 'Room title is required';
  end if;
  if p_host_pin !~ '^\d{4}$' then
    raise exception 'Host PIN must be 4 digits';
  end if;

  loop
    v_code := public.generate_room_code();
    exit when not exists (select 1 from public.rooms where code = v_code);
  end loop;

  insert into public.rooms (code, title, budget, host_pin_hash)
  values (
    v_code,
    trim(p_title),
    trim(coalesce(p_budget, '')),
    crypt(p_host_pin, gen_salt('bf'))
  )
  returning * into v_room;

  return jsonb_build_object(
    'id', v_room.id,
    'code', v_room.code,
    'title', v_room.title,
    'budget', v_room.budget,
    'status', v_room.status,
    'created_at', v_room.created_at
  );
end;
$$;

-- 5. RPC: Get Safe Public Room State (no PINs, no assignments)
create or replace function public.get_room_state(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_participants jsonb;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', p.id,
        'name', p.name,
        'ornament', p.ornament,
        'wish', p.wish,
        'created_at', p.created_at
      )
      order by p.created_at asc
    ),
    '[]'::jsonb
  )
  into v_participants
  from public.participants p
  where p.room_id = v_room.id;

  return jsonb_build_object(
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'title', v_room.title,
      'budget', v_room.budget,
      'status', v_room.status,
      'created_at', v_room.created_at,
      'drawn_at', v_room.drawn_at
    ),
    'participants', v_participants
  );
end;
$$;

-- 6. RPC: Join Room & Hang Wish on Tree
create or replace function public.join_room(
  p_code text,
  p_name text,
  p_ornament text,
  p_wish text,
  p_pin text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_participant public.participants%rowtype;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;
  if v_room.status <> 'collecting' then
    raise exception 'Room is already locked for drawing';
  end if;
  if trim(coalesce(p_name, '')) = '' then
    raise exception 'Name is required';
  end if;
  if trim(coalesce(p_wish, '')) = '' then
    raise exception 'Gift wish is required';
  end if;
  if p_pin !~ '^\d{4}$' then
    raise exception 'PIN must be 4 digits';
  end if;

  if exists (
    select 1 from public.participants
    where room_id = v_room.id and lower(trim(name)) = lower(trim(p_name))
  ) then
    raise exception 'This name is already on the tree';
  end if;

  insert into public.participants (room_id, name, ornament, wish, pin_hash)
  values (
    v_room.id,
    trim(p_name),
    coalesce(nullif(trim(p_ornament), ''), 'bauble-red'),
    trim(p_wish),
    crypt(p_pin, gen_salt('bf'))
  )
  returning * into v_participant;

  return jsonb_build_object(
    'id', v_participant.id,
    'name', v_participant.name,
    'ornament', v_participant.ornament,
    'wish', v_participant.wish,
    'created_at', v_participant.created_at
  );
end;
$$;

-- 7. RPC: Get Own Wish (verified by Name + PIN)
create or replace function public.get_my_wish(
  p_code text,
  p_name text,
  p_pin text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_participant public.participants%rowtype;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;

  select * into v_participant
  from public.participants
  where room_id = v_room.id
    and lower(trim(name)) = lower(trim(p_name));

  if not found or crypt(p_pin, v_participant.pin_hash) <> v_participant.pin_hash then
    raise exception 'Invalid name or PIN';
  end if;

  return jsonb_build_object(
    'id', v_participant.id,
    'name', v_participant.name,
    'ornament', v_participant.ornament,
    'wish', v_participant.wish
  );
end;
$$;

-- 8. RPC: Update Own Wish (before draw)
create or replace function public.update_my_wish(
  p_code text,
  p_name text,
  p_pin text,
  p_ornament text,
  p_wish text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_participant public.participants%rowtype;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;
  if v_room.status <> 'collecting' then
    raise exception 'Room is already locked';
  end if;
  if trim(coalesce(p_wish, '')) = '' then
    raise exception 'Gift wish is required';
  end if;

  select * into v_participant
  from public.participants
  where room_id = v_room.id
    and lower(trim(name)) = lower(trim(p_name));

  if not found or crypt(p_pin, v_participant.pin_hash) <> v_participant.pin_hash then
    raise exception 'Invalid name or PIN';
  end if;

  update public.participants
  set ornament = coalesce(nullif(trim(p_ornament), ''), ornament),
      wish = trim(p_wish)
  where id = v_participant.id
  returning * into v_participant;

  return jsonb_build_object(
    'id', v_participant.id,
    'name', v_participant.name,
    'ornament', v_participant.ornament,
    'wish', v_participant.wish
  );
end;
$$;

-- 9. RPC: Host Remove Participant (before draw)
create or replace function public.remove_participant(
  p_code text,
  p_host_pin text,
  p_participant_id uuid
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;
  if v_room.status <> 'collecting' then
    raise exception 'Cannot remove participants after draw';
  end if;
  if crypt(p_host_pin, v_room.host_pin_hash) <> v_room.host_pin_hash then
    raise exception 'Invalid Host PIN';
  end if;

  delete from public.participants
  where id = p_participant_id and room_id = v_room.id;
end;
$$;

-- 10. RPC: Host Lock Room & Perform Secret Santa Draw
create or replace function public.draw_room(
  p_code text,
  p_host_pin text
)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_ids uuid[];
  v_count int;
  i int;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;
  if v_room.status <> 'collecting' then
    raise exception 'Room has already been drawn';
  end if;
  if crypt(p_host_pin, v_room.host_pin_hash) <> v_room.host_pin_hash then
    raise exception 'Invalid Host PIN';
  end if;

  select array_agg(id order by random())
  into v_ids
  from public.participants
  where room_id = v_room.id;

  v_count := coalesce(array_length(v_ids, 1), 0);
  if v_count < 2 then
    raise exception 'Need at least 2 participants to draw';
  end if;

  for i in 1..v_count loop
    update public.participants
    set assigned_to = v_ids[(i % v_count) + 1]
    where id = v_ids[i];
  end loop;

  update public.rooms
  set status = 'drawn',
      drawn_at = now()
  where id = v_room.id;
end;
$$;

-- 11. RPC: Reveal Who I Drew (verified by Name + PIN)
create or replace function public.get_my_assignment(
  p_code text,
  p_name text,
  p_pin text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.rooms%rowtype;
  v_me public.participants%rowtype;
  v_target public.participants%rowtype;
begin
  select * into v_room
  from public.rooms
  where upper(trim(code)) = upper(trim(p_code));

  if not found then
    raise exception 'Room not found';
  end if;
  if v_room.status <> 'drawn' then
    raise exception 'Draw has not happened yet';
  end if;

  select * into v_me
  from public.participants
  where room_id = v_room.id
    and lower(trim(name)) = lower(trim(p_name));

  if not found or crypt(p_pin, v_me.pin_hash) <> v_me.pin_hash then
    raise exception 'Invalid name or PIN';
  end if;

  select * into v_target
  from public.participants
  where id = v_me.assigned_to;

  return jsonb_build_object(
    'myName', v_me.name,
    'targetName', v_target.name,
    'targetOrnament', v_target.ornament,
    'targetWish', v_target.wish
  );
end;
$$;

-- Grant execute permissions to anon & authenticated roles
grant execute on function public.create_room(text, text, text) to anon, authenticated;
grant execute on function public.get_room_state(text) to anon, authenticated;
grant execute on function public.join_room(text, text, text, text, text) to anon, authenticated;
grant execute on function public.get_my_wish(text, text, text) to anon, authenticated;
grant execute on function public.update_my_wish(text, text, text, text, text) to anon, authenticated;
grant execute on function public.remove_participant(text, text, uuid) to anon, authenticated;
grant execute on function public.draw_room(text, text) to anon, authenticated;
grant execute on function public.get_my_assignment(text, text, text) to anon, authenticated;
