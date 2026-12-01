"use client";

import { useState } from "react";
import { DismissibleAlert } from "@/src/shared/ui/dismissible-alert";
import { USE_MOCK_DATA } from "@/src/shared/api/config";
import {
  ConfirmRoomDialog,
  type RoomConfirmation,
} from "@/src/features/rooms/components/confirm-room-dialog";
import { BOARD_COPY } from "./board-copy";
import { BoardCanvas } from "./board-canvas";
import { BoardNotice, BoardPageLayout } from "./board-page-layout";
import { BoardToolbar } from "./board-toolbar";
import { DEFAULT_BOARD_COLOR, DEFAULT_BOARD_WIDTH } from "./board-tools";
import { useRoomBoard } from "@/src/features/rooms/hooks/use-room-board";
import { useRoomDetails } from "@/src/features/rooms/hooks/use-room-details";

const FALLBACK_TITLE = "Pizarra";

export function RoomBoardView({ roomId }: { roomId: string }) {
  if (USE_MOCK_DATA) {
    return (
      <BoardPageLayout title={FALLBACK_TITLE}>
        <BoardNotice message={BOARD_COPY.mockMode} />
      </BoardPageLayout>
    );
  }
  return <RoomBoardSession key={roomId} roomId={roomId} />;
}

function RoomBoardSession({ roomId }: { roomId: string }) {
  const room = useRoomDetails(roomId);
  const board = useRoomBoard(roomId);
  const [color, setColor] = useState(DEFAULT_BOARD_COLOR);
  const [width, setWidth] = useState(DEFAULT_BOARD_WIDTH);
  const [isClearRequested, setIsClearRequested] = useState(false);

  const isConnected = board.status === "connected";
  const canEdit = board.role === "owner" || board.role === "editor";
  const canClear = board.role === "owner" && room !== null;
  const clearConfirmation: RoomConfirmation | null =
    isClearRequested && room ? { kind: "clear", room } : null;

  function handleConfirmClear() {
    board.clearBoard();
    setIsClearRequested(false);
  }

  return (
    <BoardPageLayout title={room?.name ?? FALLBACK_TITLE}>
      {board.status === "closed" ? (
        <BoardNotice message={board.error ?? BOARD_COPY.cannotOpen} />
      ) : (
        <>
          {board.error && (
            <DismissibleAlert
              message={board.error}
              onDismiss={board.dismissError}
            />
          )}
          <BoardToolbar
            status={board.status}
            canDraw={canEdit}
            canClear={canClear}
            isReadOnly={board.role === "reader"}
            color={color}
            width={width}
            onColorChange={setColor}
            onWidthChange={setWidth}
            onClear={() => setIsClearRequested(true)}
          />
          <BoardCanvas
            strokes={board.strokes}
            canDraw={canEdit && isConnected}
            color={color}
            width={width}
            onStrokeComplete={board.sendStroke}
          />
        </>
      )}

      <ConfirmRoomDialog
        confirmation={clearConfirmation}
        busy={false}
        onConfirm={handleConfirmClear}
        onDismiss={() => setIsClearRequested(false)}
      />
    </BoardPageLayout>
  );
}
