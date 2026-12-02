import Link from "next/link";
import type { ReactNode } from "react";
import { PlusIcon } from "@/src/shared/ui/icons";

/** The mono facts line at the foot of a card (counts, dates, statuses), pushed to the bottom edge. */
export function CardFacts({ children }: { children: ReactNode }) {
  return <p className="mt-auto pt-6 font-data text-xs text-muted">{children}</p>;
}

/** An instruction at the foot of a card (what to do next): prose, so it is not set in mono. */
export function CardHint({ children }: { children: ReactNode }) {
  return <p className="mt-auto pt-6 text-sm text-muted">{children}</p>;
}

interface CreateCardProps {
  href: string;
  title: string;
  hint: string;
  /** How many cards precede it in the row: it only shows where the grid has a free slot. */
  itemsBefore: number;
}

/**
 * The action that closes a row ("Hacer una pregunta", "Subir documento"): a hairline outline without glass fill, so
 * it reads as something to do rather than something saved. Alone, it is the section's first-use state.
 */
export function CreateCard({ href, title, hint, itemsBefore }: CreateCardProps) {
  return (
    <li className={freeSlotVisibility(itemsBefore)}>
      <Link
        href={href}
        className="flex w-full flex-col rounded-glass border border-glass-edge p-6 transition-colors duration-300 hover:bg-foreground/5"
      >
        <span className="flex size-10 items-center justify-center rounded-full border border-glass-edge">
          <PlusIcon className="size-5" />
        </span>
        <span className="mt-5 text-lg font-medium tracking-tight">{title}</span>
        <CardHint>{hint}</CardHint>
      </Link>
    </li>
  );
}

/**
 * The grid has one column below `sm`, two from `sm` and four from `lg`; the card shows only at the widths where
 * the cards before it leave the last row open. With no items it is the first-use state: always shown.
 */
function freeSlotVisibility(itemsBefore: number): string {
  if (itemsBefore === 0) return "flex";
  if (itemsBefore % 2 === 1) return "hidden sm:flex";
  return itemsBefore % 4 === 0 ? "hidden" : "hidden lg:flex";
}
