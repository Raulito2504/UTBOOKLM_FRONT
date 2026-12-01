import { useEffect, useReducer, useRef } from "react";
import type {
  BoardClientMessage,
  BoardConnectionStatus,
  BoardServerMessage,
  BoardStroke,
  NewBoardStroke,
  RoomRole,
} from "@/src/features/rooms/types";
import { BOARD_COPY, describeBoardError } from "@/src/features/rooms/components/board/board-copy";
import { type BoardConnection, connectToBoard } from "@/src/features/rooms/api/connect-to-board";

interface BoardState {
  status: BoardConnectionStatus;
  /** `null` until the first snapshot tells the caller's role. */
  role: RoomRole | null;
  strokes: BoardStroke[];
  /** A dismissible notice, or the reason the board closed for good. */
  error: string | null;
}

type BoardAction =
  | { type: "frame"; message: BoardServerMessage }
  | { type: "reconnecting" }
  | { type: "failed"; message: string }
  | { type: "send-failed" }
  | { type: "error-dismissed" };

const INITIAL_STATE: BoardState = {
  status: "connecting",
  role: null,
  strokes: [],
  error: null,
};

/** Owns the board's WebSocket and the state that the server keeps in sync. */
export function useRoomBoard(roomId: string) {
  const [state, dispatch] = useReducer(boardReducer, INITIAL_STATE);
  const connectionRef = useRef<BoardConnection | null>(null);

  useEffect(() => {
    const connection = connectToBoard(roomId, {
      onMessage: (message) => dispatch({ type: "frame", message }),
      onReconnecting: () => dispatch({ type: "reconnecting" }),
      onTerminalFailure: (message) => dispatch({ type: "failed", message }),
    });
    connectionRef.current = connection;

    return () => {
      connection.close();
      connectionRef.current = null;
    };
  }, [roomId]);

  function sendStroke(stroke: NewBoardStroke) {
    send({ type: "stroke", stroke });
  }

  function clearBoard() {
    send({ type: "clear" });
  }

  function dismissError() {
    dispatch({ type: "error-dismissed" });
  }

  function send(message: BoardClientMessage) {
    if (connectionRef.current?.send(message)) return;

    dispatch({ type: "send-failed" });
  }

  return { ...state, sendStroke, clearBoard, dismissError };
}

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "frame":
      return applyServerMessage(state, action.message);
    case "reconnecting":
      return { ...state, status: "reconnecting" };
    case "failed":
      return { ...state, status: "closed", error: action.message };
    case "send-failed":
      return { ...state, error: BOARD_COPY.sendFailed };
    case "error-dismissed":
      return { ...state, error: null };
  }
}

function applyServerMessage(
  state: BoardState,
  message: BoardServerMessage,
): BoardState {
  switch (message.type) {
    case "snapshot":
      return {
        ...state,
        status: "connected",
        role: message.role,
        strokes: message.strokes,
      };
    case "stroke":
      return { ...state, strokes: [...state.strokes, message.stroke] };
    case "clear":
      return { ...state, strokes: [] };
    case "error":
      return applyServerError(state, message.error_code);
  }
}

/** `board_read_only` is how the server tells a demoted member they are a reader now. */
function applyServerError(state: BoardState, errorCode: string): BoardState {
  return {
    ...state,
    role: errorCode === "board_read_only" ? "reader" : state.role,
    error: describeBoardError(errorCode),
  };
}
