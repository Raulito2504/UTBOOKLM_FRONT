import Link from "next/link";
import { GlassHeader } from "@/src/shared/layout/glass-header";
import { ActionLink } from "@/src/shared/ui/action-link";

export function SiteHeader() {
  return (
    <GlassHeader>
      <nav aria-label="Cuenta" className="flex items-center gap-1">
        <Link href="/login" className="whitespace-nowrap rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-foreground sm:px-4">
          Iniciar sesión
        </Link>
        <ActionLink href="/register" size="sm" className="whitespace-nowrap">
          Crear cuenta
        </ActionLink>
      </nav>
    </GlassHeader>
  );
}
