import type { ReactNode } from "react";

/** A phone drawn in the glass world: a demonstration frame, never the page layout. */
export function PhoneMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`aspect-phone rounded-device border border-glass-edge bg-surface p-2 ${className}`}>
      <div className="relative isolate h-full overflow-hidden rounded-screen bg-background">
        <ScreenGlow />
        {children}
      </div>
    </div>
  );
}

/** Silver light inside the screen, so the glass sheet has something to blur. */
function ScreenGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="absolute -left-10 top-24 size-56 rounded-full bg-halo/35 blur-atmosphere" />
      <div className="absolute -right-12 top-64 size-48 rounded-full bg-halo-deep/50 blur-atmosphere" />
    </div>
  );
}
