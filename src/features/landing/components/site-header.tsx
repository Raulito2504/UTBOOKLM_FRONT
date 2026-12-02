import Link from "next/link";
import { ActionLink } from "@/src/shared/ui/action-link";
import { Glass } from "@/src/shared/ui/glass";

export function SiteHeader() {
  return (
    <div className="fixed inset-x-0 top-0 z-20 mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <Glass as="header" shape="pill" className="flex items-center justify-between gap-2 py-2 pl-4 pr-2 sm:pl-5">
        <Link href="/" className="whitespace-nowrap font-display text-base font-semibold tracking-tight">
          UTBookLM
        </Link>
        <nav aria-label="Cuenta" className="flex items-center gap-1">
          <Link href="/login" className="whitespace-nowrap rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-foreground sm:px-4">
            Iniciar sesión
          </Link>
          <ActionLink href="/register" size="sm" className="whitespace-nowrap">
            Crear cuenta
          </ActionLink>
        </nav>
      </Glass>
    </div>
  );
}
