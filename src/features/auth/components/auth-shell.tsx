import type { ReactNode } from "react";
import { GlassHeader } from "@/src/shared/layout/glass-header";
import { ActionLink } from "@/src/shared/ui/action-link";
import { Glass } from "@/src/shared/ui/glass";
import { SectionGlow } from "@/src/shared/ui/section-glow";

interface AuthShellProps {
  /** The two-tone headline: the statement in foreground, the turn in muted. */
  title: string;
  turn: string;
  /** The other auth screen, offered in the header. */
  switchTo: { href: string; label: string };
  children: ReactNode;
}

/**
 * One calm glass pane over silver light, shared by login and register. The column starts at a fixed top
 * offset (not centred) so the headline stays still while the pane grows with a step or an alert.
 */
export function AuthShell({ title, turn, switchTo, children }: AuthShellProps) {
  return (
    <>
      <GlassHeader>
        <ActionLink href={switchTo.href} variant="glass" size="sm" className="whitespace-nowrap">
          {switchTo.label}
        </ActionLink>
      </GlassHeader>
      <main className="relative flex flex-1 flex-col items-center px-6 pb-16 pt-32 sm:pt-40">
        <SectionGlow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <h1 className="max-w-xl text-center font-display text-4xl font-medium leading-display tracking-display text-balance sm:text-5xl">
          {title}
          <span className="block text-muted">{turn}</span>
        </h1>
        <Glass className="mt-10 w-full max-w-md p-6 sm:p-8">{children}</Glass>
      </main>
    </>
  );
}
