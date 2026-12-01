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
