import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AssignmentResult,
  MyWishResult,
  OrnamentId,
  PublicParticipant,
  Room,
  RoomState,
} from '../types';

interface StoredParticipant extends PublicParticipant {
  wish: string;
  pin: string;
  assignedTo: string | null;
}

interface StoredRoom extends Room {
  hostPin: string;
  participants: StoredParticipant[];
}

const STORAGE_KEY = 'xmas_secret_santa_rooms_v1';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function loadMockRooms(): Record<string, StoredRoom> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredRoom>) : {};
  } catch {
    return {};
  }
}

function saveMockRooms(rooms: Record<string, StoredRoom>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
}

function generateCode(existing: Record<string, StoredRoom>): string {
  for (;;) {
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    if (!existing[code]) return code;
  }
}

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

function assertFourDigitPin(pin: string, label = 'PIN'): void {
  if (!/^\d{4}$/.test(pin)) {
    throw new Error(`${label} 必須為 4 位數字`);
  }
}

function toPublicParticipant(p: StoredParticipant): PublicParticipant {
  return {
    id: p.id,
    name: p.name,
    ornament: p.ornament,
    wish: p.wish,
    created_at: p.created_at,
  };
}

function toPublicRoom(r: StoredRoom): Room {
  return {
    id: r.id,
    code: r.code,
    title: r.title,
    budget: r.budget,
    status: r.status,
    created_at: r.created_at,
    drawn_at: r.drawn_at ?? null,
  };
}

function translateRpcError(message: string): Error {
  const lower = message.toLowerCase();
  if (lower.includes('room not found')) return new Error('搵唔到呢個房間代碼');
  if (lower.includes('already locked') || lower.includes('already been drawn')) {
    return new Error('房間已經鎖定並完成抽籤');
  }
  if (lower.includes('already on the tree')) {
    return new Error('呢個名已經喺聖誕樹上，請用其他名或揀「修改願望」');
  }
  if (lower.includes('invalid name or pin')) {
    return new Error('名稱或 4 位 PIN 唔正確');
  }
  if (lower.includes('invalid host pin')) {
    return new Error('房主 PIN 唔正確');
  }
  if (lower.includes('at least 2 participants')) {
    return new Error('最少需要 2 位參加者先可以抽籤');
  }
  return new Error(message);
}

export const secretSantaService = {
  isCloudMode(): boolean {
    return isSupabaseConfigured;
  },

  async createRoom(
    title: string,
    budget: string,
    hostPin: string,
  ): Promise<Room> {
    const cleanTitle = title.trim();
    if (!cleanTitle) throw new Error('請輸入房間名稱');
    assertFourDigitPin(hostPin, '房主 PIN');

    if (supabase) {
      const { data, error } = await supabase.rpc('create_room', {
        p_title: cleanTitle,
        p_budget: budget.trim(),
        p_host_pin: hostPin,
      });
      if (error) throw translateRpcError(error.message);
      return data as Room;
    }

    const rooms = loadMockRooms();
    const code = generateCode(rooms);
    const room: StoredRoom = {
      id: crypto.randomUUID(),
      code,
      title: cleanTitle,
      budget: budget.trim(),
      status: 'collecting',
      created_at: new Date().toISOString(),
      drawn_at: null,
      hostPin,
      participants: [],
    };
    rooms[code] = room;
    saveMockRooms(rooms);
    return toPublicRoom(room);
  },

  async getRoomState(code: string): Promise<RoomState> {
    const normalized = normalizeCode(code);
    if (!normalized) throw new Error('請輸入房間代碼');

    if (supabase) {
      const { data, error } = await supabase.rpc('get_room_state', {
        p_code: normalized,
      });
      if (error) throw translateRpcError(error.message);
      return data as RoomState;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');

    return {
      room: toPublicRoom(room),
      participants: room.participants.map(toPublicParticipant),
    };
  },

  async joinRoom(
    code: string,
    name: string,
    ornament: OrnamentId,
    wish: string,
    pin: string,
  ): Promise<PublicParticipant> {
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    const cleanWish = wish.trim();
    if (!cleanName) throw new Error('請輸入你的名稱');
    if (!cleanWish) throw new Error('請寫下你的禮物願望');
    assertFourDigitPin(pin, '個人 PIN');

    if (supabase) {
      const { data, error } = await supabase.rpc('join_room', {
        p_code: normalized,
        p_name: cleanName,
        p_ornament: ornament,
        p_wish: cleanWish,
        p_pin: pin,
      });
      if (error) throw translateRpcError(error.message);
      return data as PublicParticipant;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');
    if (room.status !== 'collecting') {
      throw new Error('房間已經鎖定並完成抽籤');
    }

    const duplicate = room.participants.some(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      throw new Error('呢個名已經喺聖誕樹上，請用其他名或揀「修改願望」');
    }

    const participant: StoredParticipant = {
      id: crypto.randomUUID(),
      name: cleanName,
      ornament,
      wish: cleanWish,
      pin,
      assignedTo: null,
      created_at: new Date().toISOString(),
    };
    room.participants.push(participant);
    saveMockRooms(rooms);
    return toPublicParticipant(participant);
  },

  async getMyWish(
    code: string,
    name: string,
    pin: string,
  ): Promise<MyWishResult> {
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    if (!cleanName) throw new Error('請輸入你的名稱');
    assertFourDigitPin(pin, '個人 PIN');

    if (supabase) {
      const { data, error } = await supabase.rpc('get_my_wish', {
        p_code: normalized,
        p_name: cleanName,
        p_pin: pin,
      });
      if (error) throw translateRpcError(error.message);
      return data as MyWishResult;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error('名稱或 4 位 PIN 唔正確');
    }

    return {
      id: me.id,
      name: me.name,
      ornament: me.ornament,
      wish: me.wish,
    };
  },

  async updateMyWish(
    code: string,
    name: string,
    pin: string,
    ornament: OrnamentId,
    wish: string,
  ): Promise<MyWishResult> {
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    const cleanWish = wish.trim();
    if (!cleanName) throw new Error('請輸入你的名稱');
    if (!cleanWish) throw new Error('請寫下你的禮物願望');
    assertFourDigitPin(pin, '個人 PIN');

    if (supabase) {
      const { data, error } = await supabase.rpc('update_my_wish', {
        p_code: normalized,
        p_name: cleanName,
        p_pin: pin,
        p_ornament: ornament,
        p_wish: cleanWish,
      });
      if (error) throw translateRpcError(error.message);
      return data as MyWishResult;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');
    if (room.status !== 'collecting') {
      throw new Error('房間已經鎖定，唔可以再修改');
    }

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error('名稱或 4 位 PIN 唔正確');
    }

    me.ornament = ornament;
    me.wish = cleanWish;
    saveMockRooms(rooms);
    return {
      id: me.id,
      name: me.name,
      ornament: me.ornament,
      wish: me.wish,
    };
  },

  async removeParticipant(
    code: string,
    hostPin: string,
    participantId: string,
  ): Promise<void> {
    const normalized = normalizeCode(code);
    assertFourDigitPin(hostPin, '房主 PIN');

    if (supabase) {
      const { error } = await supabase.rpc('remove_participant', {
        p_code: normalized,
        p_host_pin: hostPin,
        p_participant_id: participantId,
      });
      if (error) throw translateRpcError(error.message);
      return;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');
    if (room.status !== 'collecting') {
      throw new Error('抽籤後唔可以刪除參加者');
    }
    if (room.hostPin !== hostPin) {
      throw new Error('房主 PIN 唔正確');
    }

    room.participants = room.participants.filter((p) => p.id !== participantId);
    saveMockRooms(rooms);
  },

  async drawRoom(code: string, hostPin: string): Promise<void> {
    const normalized = normalizeCode(code);
    assertFourDigitPin(hostPin, '房主 PIN');

    if (supabase) {
      const { error } = await supabase.rpc('draw_room', {
        p_code: normalized,
        p_host_pin: hostPin,
      });
      if (error) throw translateRpcError(error.message);
      return;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');
    if (room.status !== 'collecting') {
      throw new Error('房間已經鎖定並完成抽籤');
    }
    if (room.hostPin !== hostPin) {
      throw new Error('房主 PIN 唔正確');
    }
    if (room.participants.length < 2) {
      throw new Error('最少需要 2 位參加者先可以抽籤');
    }

    // Fisher-Yates shuffle then cyclic shift guarantees a valid derangement
    const shuffled = [...room.participants];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    for (let i = 0; i < shuffled.length; i += 1) {
      const giver = shuffled[i];
      const receiver = shuffled[(i + 1) % shuffled.length];
      giver.assignedTo = receiver.id;
    }

    room.status = 'drawn';
    room.drawn_at = new Date().toISOString();
    saveMockRooms(rooms);
  },

  async getMyAssignment(
    code: string,
    name: string,
    pin: string,
  ): Promise<AssignmentResult> {
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    if (!cleanName) throw new Error('請選擇或輸入你的名稱');
    assertFourDigitPin(pin, '個人 PIN');

    if (supabase) {
      const { data, error } = await supabase.rpc('get_my_assignment', {
        p_code: normalized,
        p_name: cleanName,
        p_pin: pin,
      });
      if (error) throw translateRpcError(error.message);
      return data as AssignmentResult;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error('搵唔到呢個房間代碼');
    if (room.status !== 'drawn') {
      throw new Error('尚未進行抽籤');
    }

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error('名稱或 4 位 PIN 唔正確');
    }

    const target = room.participants.find((p) => p.id === me.assignedTo);
    if (!target) {
      throw new Error('搵唔到配對結果，請聯絡房主');
    }

    return {
      myName: me.name,
      targetName: target.name,
      targetOrnament: target.ornament,
      targetWish: target.wish,
    };
  },
};
