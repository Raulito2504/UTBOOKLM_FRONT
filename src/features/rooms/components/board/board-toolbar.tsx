import type { ComponentProps } from "react";
import { Badge } from "@/src/shared/ui/badge";
import { Button } from "@/src/shared/ui/button";
import type { BoardConnectionStatus } from "@/src/features/rooms/types";
import { BOARD_COPY, connectionStatusLabels } from "./board-copy";
import { BOARD_COLORS, BOARD_WIDTHS } from "./board-tools";

interface BoardToolbarProps {
  status: BoardConnectionStatus;
  /** Shows the color and width pickers. */
  canDraw: boolean;
  /** Shows the "Limpiar" button. */
  canClear: boolean;
  isReadOnly: boolean;
  color: string;
  width: number;
  onColorChange: (color: string) => void;
  onWidthChange: (width: number) => void;
  onClear: () => void;
}

const statusBadgeVariants: Record<
  BoardConnectionStatus,
  ComponentProps<typeof Badge>["variant"]
> = {
  connecting: "warning",
  connected: "success",
  reconnecting: "warning",
  closed: "error",
};

export function BoardToolbar({
  status,
  canDraw,
  canClear,
  isReadOnly,
  color,
  width,
  onColorChange,
  onWidthChange,
  onClear,
}: BoardToolbarProps) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-3 shadow-sm">
      <span role="status">
        <Badge variant={statusBadgeVariants[status]}>
          {connectionStatusLabels[status]}
        </Badge>
      </span>
      {isReadOnly && <Badge>{BOARD_COPY.readOnlyBadge}</Badge>}

      {canDraw && (
        <>
          <ToolGroup label="Color">
            {BOARD_COLORS.map((option) => (
              <ColorButton
                key={option.value}
                label={option.label}
                color={option.value}
                selected={option.value === color}
                onSelect={() => onColorChange(option.value)}
              />
            ))}
          </ToolGroup>
          <ToolGroup label="Grosor">
            {BOARD_WIDTHS.map((option) => (
              <WidthButton
                key={option.value}
                label={option.label}
                width={option.value}
                selected={option.value === width}
                onSelect={() => onWidthChange(option.value)}
              />
            ))}
          </ToolGroup>
        </>
      )}

      {canClear && (
        <Button
          variant="secondary"
          className="ml-auto text-error"
          onClick={onClear}
        >
          Limpiar
        </Button>
      )}
    </div>
  );
}

function ToolGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2">
      {children}
    </div>
  );
}

interface ToolButtonProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function ColorButton({
  label,
  color,
  selected,
  onSelect,
}: ToolButtonProps & { color: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
      style={{ backgroundColor: color }}
      className={`h-7 w-7 rounded-full border-2 border-white outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-primary/40 ${
        selected ? "ring-2 ring-primary" : "ring-1 ring-border"
      }`}
    />
  );
}

function WidthButton({
  label,
  width,
  selected,
  onSelect,
}: ToolButtonProps & { width: number }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex h-8 w-8 items-center justify-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 ${
        selected ? "bg-primary-light" : "hover:bg-slate-100"
      }`}
    >
      <span
        aria-hidden="true"
        style={{ width, height: width }}
        className="rounded-full bg-foreground"
      />
    </button>
  );
}
