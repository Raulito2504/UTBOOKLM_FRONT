import type { ReactNode } from "react";
import { SectionGlow } from "./section-glow";

export type GridColumns = 3 | 4;

interface CardGridProps {
  /** How many cards the grid shows, so the light sits behind them and not behind empty columns. */
  cardCount: number;
  columns?: GridColumns;
  className?: string;
  children: ReactNode;
}

/**
 * A grid of glass cards (one column, two from `sm`, `columns` from `lg`) with one band of silver light behind
 * exactly the columns its cards fill.
 */
export function CardGrid({ cardCount, columns = 4, className = "", children }: CardGridProps) {
  const filledColumns = Math.min(cardCount, columns);
  const lgColumns = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <div className={`relative ${className}`} style={{ "--glow-span": `${(filledColumns / columns) * 100}%` }}>
      <SectionGlow shape="band" className="left-0 w-full lg:w-(--glow-span)" />
      <ul className={`grid gap-4 sm:grid-cols-2 ${lgColumns}`}>{children}</ul>
    </div>
  );
}
