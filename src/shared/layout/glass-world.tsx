import type { ReactNode } from "react";

/**
 * Root of every screen that adopts the glass world: scopes the tokens with `data-world="glass"` and lays
 * the background grid once, fixed behind the content.
 */
export function GlassWorld({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div data-world="glass" className={`isolate min-h-svh overflow-x-clip ${className}`}>
      <div aria-hidden="true" className="world-grid pointer-events-none fixed inset-0 -z-10" />
      {children}
    </div>
  );
}
