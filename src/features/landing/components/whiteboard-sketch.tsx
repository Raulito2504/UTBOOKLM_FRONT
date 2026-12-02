import { demoRoom } from "../demo-content";
import { boardStrokeSlice } from "../story-timing";

/*
 * A lesson sketched on the room's whiteboard: the phases as boxes joined by arrows, then an underline, drawn
 * stroke by stroke with the scene's progress. Wide screens draw the phases in a descending row; narrow
 * screens in a 2x2 snake, so the labels stay legible at phone width.
 */
interface Point {
  x: number;
  y: number;
}

interface BoardLayout {
  width: number;
  height: number;
  boxes: Point[];
}

const BOX = { width: 120, height: 64, radius: 14, arrowGap: 6, bend: 18 };

const rowLayout: BoardLayout = {
  width: 640,
  height: 260,
  boxes: [0, 1, 2, 3].map((index) => ({ x: 10 + index * 162, y: 30 + index * 40 })),
};

const snakeLayout: BoardLayout = {
  width: 320,
  height: 250,
  boxes: [
    { x: 20, y: 20 },
    { x: 180, y: 20 },
    { x: 180, y: 150 },
    { x: 20, y: 150 },
  ],
};

export function WhiteboardSketch() {
  return (
    <>
      <BoardDrawing layout={snakeLayout} className="w-full lg:hidden" />
      <BoardDrawing layout={rowLayout} className="hidden w-full lg:block" />
    </>
  );
}

function BoardDrawing({ layout, className }: { layout: BoardLayout; className: string }) {
  const phases = demoRoom.boardPhases;
  const lastBox = layout.boxes[phases.length - 1];
  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-label={`Pizarra con las fases del modelo en cascada: ${phases.join(", ")}`}
      className={className}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} className="stroke-foreground">
        {phases.map((phase, index) => (
          <PhaseBox key={phase} label={phase} box={layout.boxes[index]} strokeIndex={index * 2} />
        ))}
        {layout.boxes.slice(1).map((box, index) => (
          <Arrow key={`${box.x}-${box.y}`} from={layout.boxes[index]} to={box} strokeIndex={index * 2 + 1} />
        ))}
        <Underline box={lastBox} strokeIndex={phases.length * 2} />
      </g>
    </svg>
  );
}

function PhaseBox({ label, box, strokeIndex }: { label: string; box: Point; strokeIndex: number }) {
  return (
    <>
      <rect
        className="scene-part scene-draw"
        style={boardStrokeSlice(strokeIndex)}
        pathLength={1}
        x={box.x}
        y={box.y}
        width={BOX.width}
        height={BOX.height}
        rx={BOX.radius}
      />
      <text
        x={box.x + BOX.width / 2}
        y={box.y + BOX.height / 2 + 6}
        textAnchor="middle"
        className="scene-part scene-fade fill-foreground stroke-none font-display text-base"
        style={boardStrokeSlice(strokeIndex)}
      >
        {label}
      </text>
    </>
  );
}

function Arrow({ from, to, strokeIndex }: { from: Point; to: Point; strokeIndex: number }) {
  return (
    <path
      className="scene-part scene-draw"
      style={boardStrokeSlice(strokeIndex)}
      pathLength={1}
      d={arrowPath(centerOf(from), centerOf(to))}
    />
  );
}

function Underline({ box, strokeIndex }: { box: Point; strokeIndex: number }) {
  const y = box.y + BOX.height + 14;
  return (
    <path
      className="scene-part scene-draw stroke-halo"
      style={boardStrokeSlice(strokeIndex)}
      pathLength={1}
      strokeWidth={3}
      d={`M${box.x + 4} ${y} C ${box.x + 40} ${y + 10}, ${box.x + 90} ${y + 8}, ${box.x + BOX.width - 4} ${y - 4}`}
    />
  );
}

function centerOf(box: Point): Point {
  return { x: box.x + BOX.width / 2, y: box.y + BOX.height / 2 };
}

/** A curved arrow between two box centres, leaving and entering through the facing edges. */
function arrowPath(from: Point, to: Point): string {
  const isHorizontal = Math.abs(to.x - from.x) >= Math.abs(to.y - from.y);
  return isHorizontal ? horizontalArrow(from, to) : verticalArrow(from, to);
}

function horizontalArrow(from: Point, to: Point): string {
  const direction = Math.sign(to.x - from.x);
  const reach = BOX.width / 2 + BOX.arrowGap;
  const start = { x: from.x + direction * reach, y: from.y };
  const end = { x: to.x - direction * reach, y: to.y };
  const bend = direction * BOX.bend;
  const head = `m ${-8 * direction} -7 l ${8 * direction} 7 l ${-8 * direction} 7`;
  return `M${start.x} ${start.y} C ${start.x + bend} ${start.y}, ${end.x - bend} ${end.y}, ${end.x} ${end.y} ${head}`;
}

function verticalArrow(from: Point, to: Point): string {
  const direction = Math.sign(to.y - from.y);
  const reach = BOX.height / 2 + BOX.arrowGap;
  const start = { x: from.x, y: from.y + direction * reach };
  const end = { x: to.x, y: to.y - direction * reach };
  const bend = direction * BOX.bend;
  const head = `m -7 ${-8 * direction} l 7 ${8 * direction} l 7 ${-8 * direction}`;
  return `M${start.x} ${start.y} C ${start.x} ${start.y + bend}, ${end.x} ${end.y - bend}, ${end.x} ${end.y} ${head}`;
}
