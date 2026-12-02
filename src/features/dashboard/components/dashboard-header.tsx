import { ActionLink } from "@/src/shared/ui/action-link";
import type { UserProfile } from "@/src/features/dashboard/user-profile";

function greetingForNow(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Buenos días";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

/** Two-tone greeting, and the two ways to start something new: ask, or add a document. */
export function DashboardHeader({ user }: { user: UserProfile }) {
  const firstName = user.name.split(" ")[0];

  return (
    <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <h1 className="max-w-2xl font-display text-4xl font-medium leading-display tracking-display text-balance sm:text-5xl">
        {greetingForNow()}, {firstName}.
        <span className="block text-muted">Sigue donde te quedaste.</span>
      </h1>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ActionLink href="/rag?new=1">Hacer una pregunta</ActionLink>
        <ActionLink href="/documents" variant="glass">
          Subir documento
        </ActionLink>
      </div>
    </header>
  );
}
