interface BoardToolOption<Value> {
  value: Value;
  label: string;
}

export const BOARD_COLORS: readonly BoardToolOption<string>[] = [
  { value: "#1e293b", label: "Negro" },
  { value: "#dc2626", label: "Rojo" },
  { value: "#ea580c", label: "Naranja" },
  { value: "#16a34a", label: "Verde" },
  { value: "#2563eb", label: "Azul" },
  { value: "#9333ea", label: "Morado" },
];

export const BOARD_WIDTHS: readonly BoardToolOption<number>[] = [
  { value: 2, label: "Fino" },
  { value: 5, label: "Medio" },
  { value: 10, label: "Grueso" },
];

export const DEFAULT_BOARD_COLOR = BOARD_COLORS[0].value;
export const DEFAULT_BOARD_WIDTH = BOARD_WIDTHS[1].value;

/** The server rejects strokes with more points than this. */
export const MAX_STROKE_POINTS = 2000;
