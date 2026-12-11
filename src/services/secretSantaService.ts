import { getTranslations } from '../i18n/translations';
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

function assertFourDigitPin(pin: string, label?: string): void {
  const errors = getTranslations().errors;
  if (!/^\d{4}$/.test(pin)) {
    throw new Error(errors.pinMustBeFourDigits(label ?? errors.pinLabelDefault));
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
  const errors = getTranslations().errors;
  const lower = message.toLowerCase();
  if (lower.includes('room not found')) return new Error(errors.roomNotFound);
  if (lower.includes('already locked') || lower.includes('already been drawn')) {
    return new Error(errors.alreadyDrawn);
  }
  if (lower.includes('already on the tree')) {
    return new Error(errors.nameAlreadyOnTree);
  }
  if (lower.includes('invalid name or pin')) {
    return new Error(errors.invalidNameOrPin);
  }
  if (lower.includes('invalid host pin')) {
    return new Error(errors.invalidHostPin);
  }
  if (lower.includes('at least 2 participants')) {
    return new Error(errors.needAtLeastTwo);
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
    const errors = getTranslations().errors;
    const cleanTitle = title.trim();
    if (!cleanTitle) throw new Error(errors.enterRoomTitle);
    assertFourDigitPin(hostPin, errors.hostPinLabel);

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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    if (!normalized) throw new Error(errors.enterRoomCode);

    if (supabase) {
      const { data, error } = await supabase.rpc('get_room_state', {
        p_code: normalized,
      });
      if (error) throw translateRpcError(error.message);
      return data as RoomState;
    }

    const rooms = loadMockRooms();
    const room = rooms[normalized];
    if (!room) throw new Error(errors.roomNotFound);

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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    const cleanWish = wish.trim();
    if (!cleanName) throw new Error(errors.enterYourName);
    if (!cleanWish) throw new Error(errors.enterYourWish);
    assertFourDigitPin(pin, errors.personalPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);
    if (room.status !== 'collecting') {
      throw new Error(errors.alreadyDrawn);
    }

    const duplicate = room.participants.some(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (duplicate) {
      throw new Error(errors.nameAlreadyOnTree);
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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    if (!cleanName) throw new Error(errors.enterYourName);
    assertFourDigitPin(pin, errors.personalPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error(errors.invalidNameOrPin);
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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    const cleanWish = wish.trim();
    if (!cleanName) throw new Error(errors.enterYourName);
    if (!cleanWish) throw new Error(errors.enterYourWish);
    assertFourDigitPin(pin, errors.personalPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);
    if (room.status !== 'collecting') {
      throw new Error(errors.roomLockedCannotEdit);
    }

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error(errors.invalidNameOrPin);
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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    assertFourDigitPin(hostPin, errors.hostPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);
    if (room.status !== 'collecting') {
      throw new Error(errors.cannotRemoveAfterDraw);
    }
    if (room.hostPin !== hostPin) {
      throw new Error(errors.invalidHostPin);
    }

    room.participants = room.participants.filter((p) => p.id !== participantId);
    saveMockRooms(rooms);
  },

  async drawRoom(code: string, hostPin: string): Promise<void> {
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    assertFourDigitPin(hostPin, errors.hostPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);
    if (room.status !== 'collecting') {
      throw new Error(errors.alreadyDrawn);
    }
    if (room.hostPin !== hostPin) {
      throw new Error(errors.invalidHostPin);
    }
    if (room.participants.length < 2) {
      throw new Error(errors.needAtLeastTwo);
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
    const errors = getTranslations().errors;
    const normalized = normalizeCode(code);
    const cleanName = name.trim();
    if (!cleanName) throw new Error(errors.selectOrEnterName);
    assertFourDigitPin(pin, errors.personalPinLabel);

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
    if (!room) throw new Error(errors.roomNotFound);
    if (room.status !== 'drawn') {
      throw new Error(errors.notDrawnYet);
    }

    const me = room.participants.find(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase(),
    );
    if (!me || me.pin !== pin) {
      throw new Error(errors.invalidNameOrPin);
    }

    const target = room.participants.find((p) => p.id === me.assignedTo);
    if (!target) {
      throw new Error(errors.assignmentNotFound);
    }

    return {
      myName: me.name,
      targetName: target.name,
      targetOrnament: target.ornament,
      targetWish: target.wish,
    };
  },
};
