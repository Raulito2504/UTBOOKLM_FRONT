import { ApiError } from "@/src/shared/api/client";

const GENERIC_ROOM_ERROR = "No se pudo completar la acción. Intenta de nuevo.";
const ROOM_GONE_ERROR = "La sala ya no existe.";

const ROOM_ERROR_MESSAGES = new Map<string, string>([
  ["room_full", "La sala está llena."],
  ["room_forbidden", "Solo el propietario puede hacer esto."],
  ["not_room_member", "Ya no eres miembro de esta sala."],
  ["member_not_found", "Esa persona ya no es miembro de la sala."],
  ["user_not_found", "Esa persona ya no está disponible en tu organización."],
  ["already_room_member", "Esa persona ya es miembro de la sala."],
  ["owner_role_locked", "No se puede cambiar el rol ni quitar al propietario."],
  [
    "owner_cannot_leave",
    "El propietario no puede salir de su sala. Elimínala si ya no la necesitas.",
  ],
]);

/** 404s that name a missing person; the room itself is still there. */
const MISSING_PERSON_CODES = new Set(["member_not_found", "user_not_found"]);

/** Errors that mean the candidate the owner picked is no longer valid. */
const STALE_CANDIDATE_CODES = new Set(["user_not_found", "already_room_member"]);

export interface RoomActionFailure {
  message: string;
  /** The backend says the room no longer exists, so callers should drop it. */
  roomGone: boolean;
  /** The picked candidate is gone or already a member, so the list is outdated. */
  staleCandidate: boolean;
}

/** Runs one room action and turns a failure into a user-facing description. */
export async function tryRoomAction(
  action: () => Promise<void>,
): Promise<RoomActionFailure | null> {
  try {
    await action();
    return null;
  } catch (error) {
    return {
      message: describeRoomError(error),
      roomGone: isRoomNotFound(error),
      staleCandidate: isStaleCandidate(error),
    };
  }
}

function isRoomNotFound(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;
  if (MISSING_PERSON_CODES.has(error.errorCode)) return false;
  return error.status === 404 || error.errorCode === "room_not_found";
}

function isStaleCandidate(error: unknown): boolean {
  return error instanceof ApiError && STALE_CANDIDATE_CODES.has(error.errorCode);
}

function describeRoomError(error: unknown): string {
  if (isRoomNotFound(error)) return ROOM_GONE_ERROR;
  if (!(error instanceof ApiError)) return GENERIC_ROOM_ERROR;

  const knownMessage = ROOM_ERROR_MESSAGES.get(error.errorCode);
  if (knownMessage) return knownMessage;
  if (error.status === 422) return "Revisa el nombre (1 a 255 caracteres).";
  return GENERIC_ROOM_ERROR;
}
