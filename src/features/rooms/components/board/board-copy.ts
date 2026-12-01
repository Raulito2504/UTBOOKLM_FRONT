import type { BoardConnectionStatus } from "@/src/features/rooms/types";

export const BOARD_COPY = {
  notMember: "Ya no eres miembro de esta sala.",
  roomGone: "La sala ya no existe.",
  cannotOpen: "No se pudo abrir la pizarra.",
  sendFailed:
    "No hay conexión con la pizarra. Intenta de nuevo en un momento.",
  invalidMessage: "No se pudo enviar el trazo.",
  mockMode:
    "La pizarra necesita el backend real. Desactiva NEXT_PUBLIC_USE_MOCK_DATA para usarla.",
  readOnlyBadge: "Solo lectura",
} as const;

export const connectionStatusLabels: Record<BoardConnectionStatus, string> = {
  connecting: "Conectando...",
  connected: "Conectado",
  reconnecting: "Reconectando...",
  closed: "Desconectado",
};

const BOARD_ERROR_MESSAGES = new Map<string, string>([
  ["board_read_only", "Solo lectura: no puedes dibujar."],
  ["board_forbidden", "Solo el propietario puede limpiar la pizarra."],
  [
    "board_full",
    "La pizarra está llena. El propietario puede limpiarla.",
  ],
]);

/** Turns the `error_code` of an error frame into a message for the user. */
export function describeBoardError(errorCode: string): string {
  return BOARD_ERROR_MESSAGES.get(errorCode) ?? BOARD_COPY.invalidMessage;
}
