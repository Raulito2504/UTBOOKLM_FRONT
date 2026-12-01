import { apiClient } from "@/src/shared/api/client";
import { USE_MOCK_DATA } from "@/src/shared/api/config";
import {
  addMockRoomMember,
  createMockRoom,
  getMockRoomCandidates,
  getMockRoomMembers,
  getMockRooms,
  joinMockRoom,
  leaveMockRoom,
  removeMockRoom,
  removeMockRoomMember,
  updateMockMemberRole,
  updateMockRoom,
} from "./mock";
import { delay } from "@/src/shared/utils/delay";
import type {
  AddRoomMemberInput,
  AddRoomMemberRequest,
  AssignableRoomRole,
  BoardTicket,
  CreateRoomRequest,
  RoomCandidateListResponse,
  RoomListResponse,
  RoomMember,
  RoomMemberListResponse,
  StudyRoom,
  UpdateMemberRoleRequest,
  UpdateRoomRequest,
} from "@/src/features/rooms/types";

/** GET /api/v1/rooms */
export async function listRooms(): Promise<RoomListResponse> {
  if (USE_MOCK_DATA) {
    await delay(250);
    const items = getMockRooms();
    return { items, total: items.length };
  }
  return apiClient<RoomListResponse>("/rooms");
}

/** POST /api/v1/rooms */
export async function createRoom(
  request: CreateRoomRequest,
): Promise<StudyRoom> {
  if (USE_MOCK_DATA) {
    await delay(400);
    return createMockRoom(request);
  }
  return apiClient<StudyRoom>("/rooms", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

/** PATCH /api/v1/rooms/:room_id */
export async function updateRoom(
  id: string,
  request: UpdateRoomRequest,
): Promise<StudyRoom> {
  if (USE_MOCK_DATA) {
    await delay(300);
    const room = updateMockRoom(id, request);
    if (!room) throw new Error("Sala no encontrada");
    return room;
  }
  return apiClient<StudyRoom>(`/rooms/${id}`, {
    method: "PATCH",
    body: JSON.stringify(request),
  });
}

/** POST /api/v1/rooms/:room_id/join */
export async function joinRoom(id: string): Promise<StudyRoom> {
  if (USE_MOCK_DATA) {
    await delay(300);
    const room = joinMockRoom(id);
    if (!room) throw new Error("Sala no encontrada");
    return room;
  }
  return apiClient<StudyRoom>(`/rooms/${id}/join`, { method: "POST" });
}

/** DELETE /api/v1/rooms/:room_id */
export async function deleteRoom(id: string): Promise<void> {
  if (USE_MOCK_DATA) {
    await delay(200);
    removeMockRoom(id);
    return;
  }
  await apiClient<void>(`/rooms/${id}`, { method: "DELETE" });
}

/** GET /api/v1/rooms/:room_id */
export async function getRoom(id: string): Promise<StudyRoom> {
  if (USE_MOCK_DATA) {
    await delay(200);
    const room = getMockRooms().find((r) => r.id === id);
    if (!room) throw new Error("Sala no encontrada");
    return room;
  }
  return apiClient<StudyRoom>(`/rooms/${id}`);
}

/** GET /api/v1/rooms/:room_id/members */
export async function listRoomMembers(
  roomId: string,
): Promise<RoomMemberListResponse> {
  if (USE_MOCK_DATA) {
    await delay(200);
    const items = getMockRoomMembers(roomId);
    return { items, total: items.length };
  }
  return apiClient<RoomMemberListResponse>(`/rooms/${roomId}/members`);
}

/** GET /api/v1/rooms/:room_id/candidates (owner only) */
export async function listRoomCandidates(
  roomId: string,
): Promise<RoomCandidateListResponse> {
  if (USE_MOCK_DATA) {
    await delay(200);
    const items = getMockRoomCandidates(roomId);
    return { items, total: items.length };
  }
  return apiClient<RoomCandidateListResponse>(`/rooms/${roomId}/candidates`);
}

/** POST /api/v1/rooms/:room_id/members (owner only) */
export async function addRoomMember(
  roomId: string,
  { userId, role }: AddRoomMemberInput,
): Promise<RoomMember> {
  if (USE_MOCK_DATA) {
    await delay(300);
    return addMockRoomMember(roomId, userId, role);
  }
  const request: AddRoomMemberRequest = { user_id: userId, role };
  return apiClient<RoomMember>(`/rooms/${roomId}/members`, {
    method: "POST",
    body: JSON.stringify(request),
  });
}

/** PATCH /api/v1/rooms/:room_id/members/:user_id (owner only) */
export async function updateMemberRole(
  roomId: string,
  userId: string,
  role: AssignableRoomRole,
): Promise<RoomMember> {
  if (USE_MOCK_DATA) {
    await delay(300);
    return updateMockMemberRole(roomId, userId, role);
  }
  const request: UpdateMemberRoleRequest = { role };
  return apiClient<RoomMember>(`/rooms/${roomId}/members/${userId}`, {
    method: "PATCH",
    body: JSON.stringify(request),
  });
}

/** DELETE /api/v1/rooms/:room_id/members/:user_id (owner only) */
export async function removeRoomMember(
  roomId: string,
  userId: string,
): Promise<void> {
  if (USE_MOCK_DATA) {
    await delay(300);
    removeMockRoomMember(roomId, userId);
    return;
  }
  await apiClient<void>(`/rooms/${roomId}/members/${userId}`, {
    method: "DELETE",
  });
}

/** DELETE /api/v1/rooms/:room_id/members/me */
export async function leaveRoom(roomId: string): Promise<void> {
  if (USE_MOCK_DATA) {
    await delay(300);
    leaveMockRoom(roomId);
    return;
  }
  await apiClient<void>(`/rooms/${roomId}/members/me`, { method: "DELETE" });
}

/**
 * POST /api/v1/rooms/:room_id/board/ticket
 *
 * There is no mock: the board only works against the real backend.
 */
export async function createBoardTicket(roomId: string): Promise<BoardTicket> {
  return apiClient<BoardTicket>(`/rooms/${roomId}/board/ticket`, {
    method: "POST",
  });
}
