"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import type {
  BoardPoint,
  BoardStroke,
  NewBoardStroke,
} from "@/src/features/rooms/types";
import { MAX_STROKE_POINTS } from "./board-tools";
import { paintBoard } from "./paint-board";
import { useElementSize } from "@/src/features/rooms/hooks/use-element-size";

interface BoardCanvasProps {
  strokes: BoardStroke[];
  /** When false the canvas ignores the pointer. */
  canDraw: boolean;
  color: string;
  width: number;
  onStrokeComplete: (stroke: NewBoardStroke) => void;
}

export function BoardCanvas({
  strokes,
  canDraw,
  color,
  width,
  onStrokeComplete,
}: BoardCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // The stroke being drawn lives in a ref: it changes on every pointer move
  // and only the canvas needs to know about it.
  const draftRef = useRef<NewBoardStroke | null>(null);
  const size = useElementSize(canvasRef);

  // `size` is not read here: a resize clears the canvas, so it must repaint.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) paintWithDraft(canvas, strokes, draftRef.current);
  }, [strokes, size]);

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    const isPrimaryButton = event.button === 0;
    if (!canDraw || !isPrimaryButton) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    draftRef.current = { color, width, points: [toBoardPoint(event)] };
    paintWithDraft(event.currentTarget, strokes, draftRef.current);
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const draft = draftRef.current;
    if (!draft) return;

    if (draft.points.length < MAX_STROKE_POINTS) {
      draft.points.push(toBoardPoint(event));
      paintWithDraft(event.currentTarget, strokes, draft);
    }
  }

  function handlePointerEnd(event: PointerEvent<HTMLCanvasElement>) {
    const draft = draftRef.current;
    if (!draft) return;

    draftRef.current = null;
    onStrokeComplete(draft);
    // Until the server echoes the stroke back, the board shows no draft: a
    // rejected stroke must not stay on screen.
    paintWithDraft(event.currentTarget, strokes, null);
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Pizarra colaborativa"
        className={`h-full w-full ${
          canDraw ? "cursor-crosshair touch-none" : "cursor-default"
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      />
    </div>
  );
}

function paintWithDraft(
  canvas: HTMLCanvasElement,
  strokes: readonly NewBoardStroke[],
  draft: NewBoardStroke | null,
) {
  paintBoard(canvas, draft ? [...strokes, draft] : strokes);
}

/** Pointer position as a fraction of the canvas, so every screen size agrees. */
function toBoardPoint(event: PointerEvent<HTMLCanvasElement>): BoardPoint {
  const { left, top, width, height } =
    event.currentTarget.getBoundingClientRect();
  return [
    clampToUnit((event.clientX - left) / width),
    clampToUnit((event.clientY - top) / height),
  ];
}

function clampToUnit(value: number): number {
  return Math.min(1, Math.max(0, value));
}
