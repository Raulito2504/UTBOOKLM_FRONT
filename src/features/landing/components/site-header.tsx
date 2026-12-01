import Link from "next/link";
import { ActionLink } from "@/src/shared/ui/action-link";
import { Glass } from "@/src/shared/ui/glass";

export function SiteHeader() {
  return (
    <div className="fixed inset-x-0 top-0 z-20 px-4 pt-4">
      <Glass as="header" shape="pill" className="mx-auto flex max-w-5xl items-center justify-between py-2 pl-5 pr-2">
        <Link href="/" className="font-display text-base font-semibold tracking-tight">
          UTBookLM
        </Link>
        <nav aria-label="Cuenta" className="flex items-center gap-1">
          <Link href="/login" className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground">
            Iniciar sesión
          </Link>
          <ActionLink href="/register" size="sm">
            Crear cuenta
          </ActionLink>
        </nav>
      </Glass>
    </div>
  );
}
