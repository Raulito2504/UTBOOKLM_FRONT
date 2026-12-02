import { ActionLink } from "@/src/shared/ui/action-link";

export function HeroSection({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="hero-title" className={`flex flex-col justify-center ${className}`}>
      <h1
        id="hero-title"
        className="max-w-xl text-balance text-5xl font-medium leading-display tracking-display sm:text-6xl lg:text-7xl"
      >
        Estudia con tus apuntes.
        <span className="block text-muted">No con suposiciones.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
        Sube tus documentos y pregunta. Cada respuesta sale solo de tu material y te dice de qué página viene.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ActionLink href="/register">Crear cuenta</ActionLink>
        <ActionLink href="/login" variant="glass">
          Iniciar sesión
        </ActionLink>
      </div>
    </section>
  );
}
