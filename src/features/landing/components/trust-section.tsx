/*
 * Only what the product can prove today (PRODUCT.md, Brand Commitments). Nothing here may claim that data
 * is excluded from AI training while the free AI plan is in use.
 */
const commitments = [
  {
    title: "Tus respuestas salen de los documentos que eliges.",
    detail: "Y cada una te dice de qué documento y de qué página viene.",
  },
  {
    title: "Tus chats son tuyos.",
    detail: "Lo que le preguntas a la IA solo lo ves tú, aunque compartas organización.",
  },
  {
    title: "Tu biblioteca se queda en tu organización.",
    detail: "Los documentos que suben se comparten solo con las personas de tu misma organización.",
  },
];

export function TrustSection() {
  return (
    <section aria-labelledby="trust-title" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-3">
        <h2
          id="trust-title"
          className="text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl"
        >
          Lo que pasa con tus documentos.
        </h2>
        <ul className="lg:col-span-2">
          {commitments.map((commitment) => (
            <li key={commitment.title} className="border-t border-glass-edge py-8 first:border-t-0 first:pt-0">
              <p className="text-balance text-2xl font-medium leading-snug sm:text-3xl">{commitment.title}</p>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{commitment.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
