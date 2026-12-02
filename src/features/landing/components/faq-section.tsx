import { PlusIcon } from "@/src/shared/ui/icons";

/*
 * Every answer describes how the product works today (PRODUCT.md); nothing here is a promise. Back-end
 * sources: room cap MAX_ROOM_MEMBERS = 20 (rooms/service.py); invitations expire after
 * INVITATION_EXPIRE_DAYS = 7 and are rejected once accepted_at is set (organizations/service.py).
 */
const questions = [
  {
    question: "¿Qué archivos puedo subir?",
    answer: "PDF y PPTX: tus apuntes, presentaciones y lecturas del curso.",
  },
  {
    question: "¿Por qué mi documento dice “Procesando”?",
    answer:
      "UTBookLM divide el documento en fragmentos y los indexa para poder buscar en ellos. Con documentos largos puede tardar unos minutos; cuando dice “Indexado” ya puedes preguntarle.",
  },
  {
    question: "¿Quién ve mis chats?",
    answer: "Solo tú. Los documentos sí se comparten con las personas de tu organización, para que todos estudien del mismo material.",
  },
  {
    question: "¿Cómo son los exámenes de práctica?",
    answer: "La IA arma 10 preguntas a partir de tus documentos: de opción múltiple, de verdadero o falso y abiertas.",
  },
  {
    question: "¿Cuántas personas caben en una sala?",
    answer: "Hasta 20. Quien crea la sala decide si es pública o privada y si quien se une entra como editor o como lector.",
  },
  {
    question: "¿Cómo invito a mi grupo?",
    answer: "Genera un enlace de invitación con el correo de la persona. Sirve una sola vez y vence en 7 días.",
  },
];

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-3">
        <h2 id="faq-title" className="text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl">
          Preguntas frecuentes.
        </h2>
        <div className="lg:col-span-2">
          {questions.map((item) => (
            <details key={item.question} className="group border-t border-glass-edge first:border-t-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium">
                {item.question}
                <PlusIcon className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-xl pb-6 text-lg leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
