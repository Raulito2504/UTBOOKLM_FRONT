export type RoomVisibility = "public" | "private";
export type RoomRole = "owner" | "editor" | "reader";
/** Roles the owner can hand out; "owner" is fixed at creation. */
export type AssignableRoomRole = Exclude<RoomRole, "owner">;

export interface StudyRoom {
  id: string;
  name: string;
  description: string;
  visibility: RoomVisibility;
  /** Role given to whoever joins the room. */
  join_role: AssignableRoomRole;
  member_count: number;
  max_members: number;
  role: RoomRole | null;
  is_member: boolean;
  created_at: string;
}

export interface RoomListResponse {
  items: StudyRoom[];
  total: number;
}

export interface CreateRoomRequest {
  name: string;
  description: string;
  visibility: RoomVisibility;
  join_role: AssignableRoomRole;
}

export type UpdateRoomRequest = Partial<CreateRoomRequest>;

/** The "Acceso general" settings of a room. */
export type RoomAccessSettings = Pick<
  CreateRoomRequest,
  "visibility" | "join_role"
>;

/** A person of the organization the owner can still add to a room. */
export interface RoomCandidate {
  user_id: string;
  name: string;
  email: string;
}

export interface RoomCandidateListResponse {
  items: RoomCandidate[];
  total: number;
}

export interface RoomMember extends RoomCandidate {
  role: RoomRole;
  joined_at: string;
}

export interface RoomMemberListResponse {
  items: RoomMember[];
  total: number;
}

/** What the caller of `addRoomMember` provides. */
export interface AddRoomMemberInput {
  userId: string;
  role: AssignableRoomRole;
}

/** Wire shape of `POST /rooms/:room_id/members`. */
export interface AddRoomMemberRequest {
  user_id: string;
  role: AssignableRoomRole;
}

export interface UpdateMemberRoleRequest {
  role: AssignableRoomRole;
}

/** A point of a stroke, with x and y in [0, 1] relative to the canvas size. */
export type BoardPoint = [x: number, y: number];

/** What a drawer sends; the server adds `id` and `author_id`. */
export interface NewBoardStroke {
  /** Hex color such as "#1e293b". */
  color: string;
  /** Integer from 1 to 20. */
  width: number;
  /** From 1 to 2000 points. */
  points: BoardPoint[];
}

export interface BoardStroke extends NewBoardStroke {
  id: string;
  author_id: string;
}

/** Response of `POST /rooms/:room_id/board/ticket`; the ticket is valid for `expires_in` seconds. */
export interface BoardTicket {
  ticket: string;
  expires_in: number;
}

export type BoardConnectionStatus =
  | "connecting"
  | "connected"
  | "reconnecting"
  | "closed";

/** Frames the server sends over the board WebSocket. */
export type BoardServerMessage =
  | { type: "snapshot"; strokes: BoardStroke[]; role: RoomRole }
  | { type: "stroke"; stroke: BoardStroke }
  | { type: "clear" }
  | { type: "error"; error_code: string };

/** Frames the client sends over the board WebSocket. */
export type BoardClientMessage =
  | { type: "stroke"; stroke: NewBoardStroke }
  | { type: "clear" };
