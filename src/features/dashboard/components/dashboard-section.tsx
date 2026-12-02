import Link from "next/link";
import type { ReactNode } from "react";
import { CardGrid, type GridColumns } from "@/src/shared/ui/card-grid";

interface DashboardSectionProps {
  id: string;
  title: string;
  /** "Ver todo" to the screen that owns the full list. */
  seeAllHref?: string;
  /** How many cards the row shows, so the light sits behind them and not behind empty columns. */
  cardCount: number;
  columns?: GridColumns;
  /** Shown instead of the grid when the row has no cards. */
  emptyMessage?: string;
  children: ReactNode;
}

/** A titled row of glass cards with a band of silver light behind exactly the cards it shows. */
export function DashboardSection({ id, title, seeAllHref, cardCount, columns = 4, emptyMessage, children }: DashboardSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section aria-labelledby={titleId} className="mt-16 first:mt-0">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={titleId} className="text-2xl font-medium tracking-tight">
          {title}
        </h2>
        {seeAllHref && (
          <Link href={seeAllHref} className="whitespace-nowrap text-sm text-muted transition-colors duration-300 hover:text-foreground">
            Ver todo
          </Link>
        )}
      </div>
      {cardCount === 0 ? (
        <p className="mt-4 text-sm text-muted">{emptyMessage}</p>
      ) : (
        <CardGrid cardCount={cardCount} columns={columns} className="mt-6">
          {children}
        </CardGrid>
      )}
    </section>
  );
}
