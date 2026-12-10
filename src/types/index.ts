export type RoomStatus = 'collecting' | 'drawn';

export type OrnamentId =
  | 'bauble-red'
  | 'bauble-gold'
  | 'star'
  | 'gingerbread'
  | 'candy-cane'
  | 'bell'
  | 'snowflake'
  | 'gift-box';

export interface OrnamentOption {
  id: OrnamentId;
  label: string;
  emoji: string;
  accentColor: string;
}

export interface Room {
  id: string;
  code: string;
  title: string;
  budget: string;
  status: RoomStatus;
  created_at: string;
  drawn_at?: string | null;
}

export interface PublicParticipant {
  id: string;
  name: string;
  ornament: OrnamentId;
  wish?: string;
  created_at: string;
}

export interface RoomState {
  room: Room;
  participants: PublicParticipant[];
}

export interface MyWishResult {
  id: string;
  name: string;
  ornament: OrnamentId;
  wish: string;
}

export interface AssignmentResult {
  myName: string;
  targetName: string;
  targetOrnament: OrnamentId;
  targetWish: string;
}
