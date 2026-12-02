"use client";

import { type ReactNode, type RefObject, useLayoutEffect, useRef, useState } from "react";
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

type FillCardGridProps = Omit<CardGridProps, "columns">;

/**
 * A full-width grid of glass cards: as many 16rem columns as the width allows. The column count is only known once
 * the browser lays the grid out, so it is measured, and the band of light spans the columns the cards fill.
 */
export function FillCardGrid({ cardCount, className = "", children }: FillCardGridProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const columnCount = useRenderedColumnCount(listRef);
  const filledColumns = Math.min(cardCount, columnCount);

  return (
    <div className={`relative ${className}`} style={{ "--glow-span": `${(filledColumns / columnCount) * 100}%` }}>
      <SectionGlow shape="band" className="left-0 w-(--glow-span)" />
      <ul ref={listRef} className="grid grid-cols-fill-cards gap-4">
        {children}
      </ul>
    </div>
  );
}

/**
 * The grid's column tracks as the browser resolved them. `auto-fill` keeps empty tracks in the computed
 * `grid-template-columns`, so its length is the column count. Measured before paint and on every resize.
 */
function useRenderedColumnCount(gridRef: RefObject<HTMLElement | null>): number {
  const [columnCount, setColumnCount] = useState(1);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const measure = () => setColumnCount(getComputedStyle(grid).gridTemplateColumns.split(" ").length);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [gridRef]);

  return columnCount;
}
