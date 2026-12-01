import type {
  BoardPoint,
  BoardServerMessage,
  BoardStroke,
  RoomRole,
} from "@/src/features/rooms/types";

/** Turns a raw WebSocket frame into a typed message; `null` when malformed. */
export function parseBoardMessage(data: unknown): BoardServerMessage | null {
  if (typeof data !== "string") return null;

  const frame = parseJsonObject(data);
  if (!frame) return null;

  switch (frame.type) {
    case "snapshot":
      return parseSnapshot(frame);
    case "stroke":
      return isBoardStroke(frame.stroke)
        ? { type: "stroke", stroke: frame.stroke }
        : null;
    case "clear":
      return { type: "clear" };
    case "error":
      return typeof frame.error_code === "string"
        ? { type: "error", error_code: frame.error_code }
        : null;
    default:
      return null;
  }
}

function parseJsonObject(text: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(text);
    return isRecord(value) ? value : null;
  } catch {
    return null;
  }
}

function parseSnapshot(
  frame: Record<string, unknown>,
): BoardServerMessage | null {
  const { strokes, role } = frame;
  if (!Array.isArray(strokes) || !strokes.every(isBoardStroke)) return null;
  if (!isRoomRole(role)) return null;
  return { type: "snapshot", strokes, role };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRoomRole(value: unknown): value is RoomRole {
  return value === "owner" || value === "editor" || value === "reader";
}

function isBoardStroke(value: unknown): value is BoardStroke {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.author_id === "string" &&
    typeof value.color === "string" &&
    typeof value.width === "number" &&
    Array.isArray(value.points) &&
    value.points.length > 0 &&
    value.points.every(isBoardPoint)
  );
}

function isBoardPoint(value: unknown): value is BoardPoint {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === "number" &&
    typeof value[1] === "number"
  );
}
