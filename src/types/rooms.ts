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

export interface RoomMember {
  user_id: string;
  name: string;
  email: string;
  role: RoomRole;
  joined_at: string;
}

export interface RoomMemberListResponse {
  items: RoomMember[];
  total: number;
}

export interface UpdateMemberRoleRequest {
  role: AssignableRoomRole;
}
