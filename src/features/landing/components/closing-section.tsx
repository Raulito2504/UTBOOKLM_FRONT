import { ActionLink } from "@/src/shared/ui/action-link";
import { Atmosphere } from "./atmosphere";

export function ClosingSection() {
  return (
    <section aria-labelledby="closing-title" className="relative isolate">
      <Atmosphere />
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-32">
        <h2
          id="closing-title"
          className="max-w-3xl text-balance text-5xl font-medium leading-display tracking-display sm:text-6xl lg:text-7xl"
        >
          Tus apuntes ya tienen las respuestas.
          <span className="block text-muted">Empieza a preguntarles.</span>
        </h2>
        <div className="mt-12 flex flex-wrap gap-3">
          <ActionLink href="/register">Crear cuenta</ActionLink>
          <ActionLink href="/login" variant="glass">
            Iniciar sesión
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
