import { ApiError } from "@/src/shared/api/client";
import { API_BASE_URL } from "@/src/shared/api/config";
import { createBoardTicket } from "./service";
import type {
  BoardClientMessage,
  BoardServerMessage,
} from "@/src/features/rooms/types";
import { BOARD_COPY } from "@/src/features/rooms/components/board/board-copy";
import { parseBoardMessage } from "./parse-board-message";

const CLOSE_BAD_TICKET = 4401;
const RECONNECT_BASE_DELAY_MS = 1000;
const RECONNECT_MAX_DELAY_MS = 10_000;

/** WebSocket close codes after which reconnecting can never succeed. */
const REFUSED_CLOSE_MESSAGES = new Map<number, string>([
  [4403, BOARD_COPY.notMember],
  [4404, BOARD_COPY.roomGone],
]);

/** Ticket request statuses after which reconnecting can never succeed. */
const REFUSED_TICKET_MESSAGES = new Map<number, string>([
  [403, BOARD_COPY.notMember],
  [404, BOARD_COPY.roomGone],
]);

export interface BoardConnectionHandlers {
  onMessage: (message: BoardServerMessage) => void;
  onReconnecting: () => void;
  /** The connection gave up for good; it will not reconnect. */
  onTerminalFailure: (message: string) => void;
}

export interface BoardConnection {
  /** Returns `false` when the socket is not open, so nothing was sent. */
  send: (message: BoardClientMessage) => boolean;
  close: () => void;
}

/**
 * Keeps one board WebSocket alive: every (re)connection asks for a new
 * short-lived ticket and waits with exponential backoff between failures.
 */
export function connectToBoard(
  roomId: string,
  handlers: BoardConnectionHandlers,
): BoardConnection {
  let socket: WebSocket | null = null;
  let reconnectTimer: number | undefined;
  let failedAttempts = 0;
  let hasRetriedBadTicket = false;
  let isClosed = false;

  void connect();

  return { send, close };

  async function connect() {
    const ticket = await requestTicket();
    if (isClosed || ticket === null) return;

    openSocket(ticket);
  }

  async function requestTicket(): Promise<string | null> {
    try {
      const { ticket } = await createBoardTicket(roomId);
      return ticket;
    } catch (error) {
      handleTicketFailure(error);
      return null;
    }
  }

  function handleTicketFailure(error: unknown) {
    if (isClosed) return;

    const refusal =
      error instanceof ApiError
        ? REFUSED_TICKET_MESSAGES.get(error.status)
        : undefined;
    if (refusal) {
      giveUp(refusal);
      return;
    }
    scheduleReconnect();
  }

  function openSocket(ticket: string) {
    const board = new WebSocket(buildBoardSocketUrl(roomId, ticket));
    board.onmessage = (event) => handleFrame(event.data);
    board.onclose = (event) => handleSocketClose(event.code);
    socket = board;
  }

  function handleFrame(data: unknown) {
    const message = parseBoardMessage(data);
    if (!message) return;

    if (message.type === "snapshot") resetRetryBudget();
    handlers.onMessage(message);
  }

  /** A snapshot proves the ticket and the connection worked. */
  function resetRetryBudget() {
    failedAttempts = 0;
    hasRetriedBadTicket = false;
  }

  function handleSocketClose(code: number) {
    if (isClosed) return;

    if (code === CLOSE_BAD_TICKET) {
      retryOnceWithFreshTicket();
      return;
    }

    const refusal = REFUSED_CLOSE_MESSAGES.get(code);
    if (refusal) {
      giveUp(refusal);
      return;
    }
    scheduleReconnect();
  }

  function retryOnceWithFreshTicket() {
    if (hasRetriedBadTicket) {
      giveUp(BOARD_COPY.cannotOpen);
      return;
    }
    hasRetriedBadTicket = true;
    void connect();
  }

  function scheduleReconnect() {
    handlers.onReconnecting();
    const delay = Math.min(
      RECONNECT_BASE_DELAY_MS * 2 ** failedAttempts,
      RECONNECT_MAX_DELAY_MS,
    );
    failedAttempts += 1;
    reconnectTimer = window.setTimeout(() => void connect(), delay);
  }

  function giveUp(message: string) {
    handlers.onTerminalFailure(message);
    close();
  }

  function send(message: BoardClientMessage): boolean {
    if (socket?.readyState !== WebSocket.OPEN) return false;

    socket.send(JSON.stringify(message));
    return true;
  }

  function close() {
    isClosed = true;
    window.clearTimeout(reconnectTimer);
    socket?.close();
  }
}

/** Same host as the REST API, with the WebSocket scheme (http→ws, https→wss). */
function buildBoardSocketUrl(roomId: string, ticket: string): string {
  const url = new URL(`${API_BASE_URL}/rooms/${roomId}/ws`, window.location.href);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  url.searchParams.set("ticket", ticket);
  return url.toString();
}
