import { ActionLink } from "@/src/shared/ui/action-link";
import { AnswerSheet } from "./answer-sheet";
import { Atmosphere } from "./atmosphere";
import { PhoneMockup } from "./phone-mockup";
import { RecentDocuments } from "./recent-documents";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <Atmosphere />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-36 lg:min-h-svh lg:grid-cols-2 lg:pb-16 lg:pt-28">
        <HeroCopy />
        <HeroProduct />
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <div className="max-w-xl">
      <h1
        id="hero-title"
        className="text-balance text-5xl font-medium leading-display tracking-display sm:text-6xl lg:text-7xl"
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
    </div>
  );
}

function HeroProduct() {
  return (
    <figure className="motion-rise flex flex-col items-center gap-4">
      <PhoneMockup className="w-72 sm:w-80">
        <RecentDocuments />
        <AnswerSheet />
      </PhoneMockup>
      <figcaption className="font-data text-xs text-muted">Contenido de ejemplo</figcaption>
    </figure>
  );
}
