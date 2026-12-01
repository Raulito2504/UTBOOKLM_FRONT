import type { NewBoardStroke } from "@/src/features/rooms/types";

/** Repaints the whole board; strokes are stored relative to the canvas size. */
export function paintBoard(
  canvas: HTMLCanvasElement,
  strokes: readonly NewBoardStroke[],
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  matchBackingStoreToDisplay(canvas);
  context.clearRect(0, 0, canvas.width, canvas.height);
  for (const stroke of strokes) paintStroke(context, stroke);
}

/** Keeps one canvas pixel per device pixel so lines stay sharp on HiDPI screens. */
function matchBackingStoreToDisplay(canvas: HTMLCanvasElement) {
  const { width, height } = canvas.getBoundingClientRect();
  const pixelWidth = Math.round(width * window.devicePixelRatio);
  const pixelHeight = Math.round(height * window.devicePixelRatio);

  // Assigning width or height clears the canvas, so only do it on a real change.
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
}

function paintStroke(
  context: CanvasRenderingContext2D,
  { color, width, points }: NewBoardStroke,
) {
  const { canvas } = context;

  context.strokeStyle = color;
  context.lineWidth = width * window.devicePixelRatio;
  context.lineCap = "round";
  context.lineJoin = "round";

  context.beginPath();
  context.moveTo(points[0][0] * canvas.width, points[0][1] * canvas.height);
  // Starting over the first point makes a one-point stroke render as a dot.
  for (const [x, y] of points) {
    context.lineTo(x * canvas.width, y * canvas.height);
  }
  context.stroke();
}
