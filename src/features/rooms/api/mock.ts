import { ApiError } from "@/src/shared/api/client";
import type {
  AssignableRoomRole,
  CreateRoomRequest,
  RoomCandidate,
  RoomMember,
  RoomRole,
  StudyRoom,
  UpdateRoomRequest,
} from "@/src/features/rooms/types";

type MockPerson = Pick<RoomMember, "user_id" | "name" | "email">;

const CURRENT_USER: MockPerson = {
  user_id: "usr_001",
  name: "Esmeralda Mendoza",
  email: "esmeralda@universidad.edu",
};

const OTHER_PEOPLE: MockPerson[] = [
  { user_id: "usr_002", name: "Valeria Núñez", email: "valeria@universidad.edu" },
  { user_id: "usr_003", name: "Diego Salazar", email: "diego@universidad.edu" },
  { user_id: "usr_004", name: "Camila Ortega", email: "camila@universidad.edu" },
  { user_id: "usr_005", name: "Mateo Herrera", email: "mateo@universidad.edu" },
  { user_id: "usr_006", name: "Regina Cruz", email: "regina@universidad.edu" },
  { user_id: "usr_007", name: "Andrés Lozano", email: "andres@universidad.edu" },
  { user_id: "usr_008", name: "Paula Reyes", email: "paula@universidad.edu" },
  { user_id: "usr_009", name: "Sofía Aguirre", email: "sofia@universidad.edu" },
];

export const mockRooms: StudyRoom[] = [
  {
    id: "room_001",
    name: "Repaso — Matemáticas Discretas",
    description: "Sesión grupal para repasar grafos y árboles antes del parcial.",
    visibility: "public",
    join_role: "reader",
    member_count: 6,
    max_members: 20,
    role: "owner",
    is_member: true,
    created_at: "2026-06-20T18:00:00Z",
  },
  {
    id: "room_002",
    name: "Proyecto UTBookLM — Sprint 3",
    description: "Pizarra colaborativa para diseño de endpoints y frontend.",
    visibility: "private",
    join_role: "editor",
    member_count: 4,
    max_members: 20,
    role: "editor",
    is_member: true,
    created_at: "2026-06-22T10:00:00Z",
  },
  {
    id: "room_003",
    name: "Bases de Datos — Normalización",
    description: "Resolver ejercicios de formas normales en equipo.",
    visibility: "public",
    join_role: "reader",
    member_count: 3,
    max_members: 20,
    role: null,
    is_member: false,
    created_at: "2026-06-25T14:30:00Z",
  },
  {
    id: "room_004",
    name: "Flashcards en vivo",
    description: "Repaso rápido de flashcards generadas por IA.",
    visibility: "public",
    join_role: "reader",
    member_count: 8,
    max_members: 20,
    role: null,
    is_member: false,
    created_at: "2026-06-28T20:00:00Z",
  },
];

let roomsStore = [...mockRooms];

export function getMockRooms(): StudyRoom[] {
  return [...roomsStore];
}

export function createMockRoom(request: CreateRoomRequest): StudyRoom {
  const room: StudyRoom = {
    id: `room_${Date.now()}`,
    name: request.name,
    description: request.description,
    visibility: request.visibility,
    join_role: request.join_role,
    member_count: 1,
    max_members: 20,
    role: "owner",
    is_member: true,
    created_at: new Date().toISOString(),
  };
  roomsStore = [room, ...roomsStore];
  return room;
}

export function joinMockRoom(id: string): StudyRoom | null {
  const index = roomsStore.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const room = roomsStore[index];
  if (room.is_member) return room;

  const updated: StudyRoom = {
    ...room,
    is_member: true,
    role: room.join_role,
    member_count: room.member_count + 1,
  };
  roomsStore[index] = updated;
  addMemberToSeededRoster(updated);
  return updated;
}

export function updateMockRoom(
  id: string,
  request: UpdateRoomRequest,
): StudyRoom | null {
  const index = roomsStore.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const updated: StudyRoom = { ...roomsStore[index], ...request };
  roomsStore[index] = updated;
  return updated;
}

export function removeMockRoom(id: string): boolean {
  const before = roomsStore.length;
  roomsStore = roomsStore.filter((r) => r.id !== id);
  return roomsStore.length < before;
}

const rostersByRoom = new Map<string, RoomMember[]>();

export function getMockRoomMembers(roomId: string): RoomMember[] {
  const room = findRoomOrThrow(roomId);
  if (!room.is_member) {
    throw mockApiError(403, "not_room_member", "No eres miembro de la sala");
  }
  return [...rosterOf(room)];
}

export function getMockRoomCandidates(roomId: string): RoomCandidate[] {
  const room = findOwnedRoomOrThrow(roomId);
  const memberIds = new Set(rosterOf(room).map((m) => m.user_id));
  return OTHER_PEOPLE.filter((person) => !memberIds.has(person.user_id));
}

export function addMockRoomMember(
  roomId: string,
  userId: string,
  role: AssignableRoomRole,
): RoomMember {
  const room = findOwnedRoomOrThrow(roomId);
  const roster = rosterOf(room);

  const person = OTHER_PEOPLE.find((p) => p.user_id === userId);
  if (!person) throw mockApiError(404, "user_not_found", "Persona no encontrada");
  if (roster.some((m) => m.user_id === userId)) {
    throw mockApiError(409, "already_room_member", "Ya es miembro de la sala");
  }
  if (roster.length >= room.max_members) {
    throw mockApiError(409, "room_full", "La sala está llena");
  }

  const added: RoomMember = { ...person, role, joined_at: new Date().toISOString() };
  appendMember(room, added);
  return added;
}

export function updateMockMemberRole(
  roomId: string,
  userId: string,
  role: AssignableRoomRole,
): RoomMember {
  const room = findOwnedRoomOrThrow(roomId);
  const target = findRegularMemberOrThrow(room, userId);

  const updated: RoomMember = { ...target, role };
  rostersByRoom.set(
    roomId,
    rosterOf(room).map((m) => (m.user_id === userId ? updated : m)),
  );
  return updated;
}

export function removeMockRoomMember(roomId: string, userId: string): void {
  const room = findOwnedRoomOrThrow(roomId);
  findRegularMemberOrThrow(room, userId);
  dropMember(room, userId);
}

export function leaveMockRoom(roomId: string): void {
  const room = findRoomOrThrow(roomId);
  if (room.role === "owner") {
    throw mockApiError(409, "owner_cannot_leave", "El propietario no puede salir");
  }
  if (!room.is_member) {
    throw mockApiError(404, "member_not_found", "No eres miembro de la sala");
  }
  dropMember(room, CURRENT_USER.user_id);
}

function findRoomOrThrow(roomId: string): StudyRoom {
  const room = roomsStore.find((r) => r.id === roomId);
  if (!room) throw mockApiError(404, "room_not_found", "Sala no encontrada");
  return room;
}

function findOwnedRoomOrThrow(roomId: string): StudyRoom {
  const room = findRoomOrThrow(roomId);
  if (room.role !== "owner") {
    throw mockApiError(403, "room_forbidden", "Solo el propietario puede hacer esto");
  }
  return room;
}

/** The member to act on; the owner's role is locked, so it never qualifies. */
function findRegularMemberOrThrow(room: StudyRoom, userId: string): RoomMember {
  const member = rosterOf(room).find((m) => m.user_id === userId);
  if (!member) {
    throw mockApiError(404, "member_not_found", "Miembro no encontrado");
  }
  if (member.role === "owner") {
    throw mockApiError(409, "owner_role_locked", "El rol del propietario no cambia");
  }
  return member;
}

function dropMember(room: StudyRoom, userId: string): void {
  const remaining = rosterOf(room).filter((m) => m.user_id !== userId);
  rostersByRoom.set(room.id, remaining);

  const leftItself = userId === CURRENT_USER.user_id;
  const updated: StudyRoom = {
    ...room,
    member_count: remaining.length,
    is_member: leftItself ? false : room.is_member,
    role: leftItself ? null : room.role,
  };
  replaceStoredRoom(updated);
}

function appendMember(room: StudyRoom, member: RoomMember): void {
  const roster = [...rosterOf(room), member];
  rostersByRoom.set(room.id, roster);
  replaceStoredRoom({ ...room, member_count: roster.length });
}

function replaceStoredRoom(updated: StudyRoom): void {
  roomsStore = roomsStore.map((r) => (r.id === updated.id ? updated : r));
}

/** A joiner appears in the roster only if it was already built from the room. */
function addMemberToSeededRoster(room: StudyRoom): void {
  const roster = rostersByRoom.get(room.id);
  if (!roster) return;
  rostersByRoom.set(room.id, [
    ...roster,
    toMember(room, CURRENT_USER, room.join_role),
  ]);
}

function rosterOf(room: StudyRoom): RoomMember[] {
  const existing = rostersByRoom.get(room.id);
  if (existing) return existing;

  const seeded = seedRoster(room);
  rostersByRoom.set(room.id, seeded);
  return seeded;
}

/** Owner first, then the current user (if not the owner), then filler people. */
function seedRoster(room: StudyRoom): RoomMember[] {
  const isOwner = room.role === "owner";
  const owner = isOwner ? CURRENT_USER : OTHER_PEOPLE[0];
  const roster = [toMember(room, owner, "owner")];
  if (room.role && !isOwner) {
    roster.push(toMember(room, CURRENT_USER, room.role));
  }

  OTHER_PEOPLE.filter((person) => person !== owner)
    .slice(0, Math.max(room.member_count - roster.length, 0))
    .forEach((person, index) => {
      roster.push(toMember(room, person, index % 2 === 0 ? "editor" : "reader"));
    });
  return roster;
}

function toMember(room: StudyRoom, person: MockPerson, role: RoomRole): RoomMember {
  return { ...person, role, joined_at: room.created_at };
}

function mockApiError(status: number, errorCode: string, message: string): ApiError {
  return new ApiError(status, errorCode, message);
}
