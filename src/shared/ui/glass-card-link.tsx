import Link from "next/link";
import type { ReactNode } from "react";
import { Glass } from "./glass";

interface GlassCardLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * A whole glass card that is one link. Hover brightens it through a layer on top, because the glass utility
 * owns the card's own background.
 */
export function GlassCardLink({ href, children, className = "" }: GlassCardLinkProps) {
  return (
    <Link href={href} className={`group relative flex rounded-glass ${className}`}>
      <Glass className="flex w-full flex-col p-6">{children}</Glass>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-glass transition-colors duration-300 group-hover:bg-foreground/5"
      />
    </Link>
  );
}
