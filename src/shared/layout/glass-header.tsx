import Link from "next/link";
import type { ReactNode } from "react";
import { Glass } from "@/src/shared/ui/glass";

interface GlassHeaderProps {
  children: ReactNode;
  /** Where the wordmark leads: the landing for guests, the dashboard inside the app. */
  homeHref?: string;
  /**
   * Panels that open below the pill. They render beside it, never inside it: the pill's backdrop-filter
   * would make it their backdrop root, and their own blur would only see the pill.
   */
  menus?: ReactNode;
  /** Spans the window instead of the 72rem column, so its edges line up with a full-width screen below it. */
  isFullWidth?: boolean;
}

/** The floating glass pill header: the wordmark, and the screen's own actions on the right. */
export function GlassHeader({ children, homeHref = "/", menus, isFullWidth = false }: GlassHeaderProps) {
  const columnWidth = isFullWidth ? "" : "max-w-6xl";

  return (
    <div className={`fixed inset-x-0 top-0 z-20 mx-auto ${columnWidth} px-4 pt-4 sm:px-6`}>
      <Glass as="header" shape="pill" className="flex items-center justify-between gap-2 py-2 pl-4 pr-2 sm:pl-5">
        <Link href={homeHref} className="whitespace-nowrap font-display text-base font-semibold tracking-tight">
          UTBookLM
        </Link>
        {children}
      </Glass>
      {menus}
    </div>
  );
}
