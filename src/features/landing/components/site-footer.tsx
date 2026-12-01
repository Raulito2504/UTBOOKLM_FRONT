import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-glass-edge">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <p>
          <span className="font-medium text-foreground">UTBookLM</span> · Estudia con tus propios documentos
        </p>
        <nav aria-label="Pie de página" className="flex gap-6">
          <Link href="/login" className="transition-colors hover:text-foreground">
            Iniciar sesión
          </Link>
          <Link href="/register" className="transition-colors hover:text-foreground">
            Crear cuenta
          </Link>
        </nav>
      </div>
    </footer>
  );
}
