import type { ComponentType } from "react";
import { stepFragmentSlice } from "../story-timing";
import { CitedSourceFragment, DocumentPickerFragment, RetrievalFragment } from "./step-fragments";

interface StoryStep {
  title: string;
  echo: string;
  body: string;
  Fragment: ComponentType;
}

const steps: StoryStep[] = [
  {
    title: "Pregunta sobre tu material.",
    echo: "Como se la harías a un compañero.",
    body: "Elige los documentos de tu clase y escribe tu duda.",
    Fragment: DocumentPickerFragment,
  },
  {
    title: "La respuesta sale de tus documentos.",
    echo: "No de internet.",
    body: "UTBookLM busca en lo que subiste los fragmentos que responden tu pregunta y arma la respuesta con ellos.",
    Fragment: RetrievalFragment,
  },
  {
    title: "Cada afirmación trae su fuente.",
    echo: "Con página y fragmento.",
    body: "Revisa de dónde salió cada parte antes de aprendértela.",
    Fragment: CitedSourceFragment,
  },
];

/** The text side of the scroll story: one step per screen while the phone stays pinned beside it. */
export function StorySteps({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="story-title" className={className}>
      <h2 id="story-title" className="sr-only">
        Cómo funciona
      </h2>
      <ol className="flex flex-col gap-24 lg:gap-0">
        {steps.map((step, index) => (
          <Step key={step.title} step={step} index={index} />
        ))}
      </ol>
    </section>
  );
}

function Step({ step, index }: { step: StoryStep; index: number }) {
  const { Fragment } = step;
  return (
    <li className="flex flex-col justify-center lg:min-h-svh lg:last:min-h-0 lg:last:py-24">
      <h3 className="max-w-xl text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl lg:text-6xl">
        {step.title}
        <span className="block text-muted">{step.echo}</span>
      </h3>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{step.body}</p>
      <div className="scene-part scene-fade mt-10 max-w-md" style={stepFragmentSlice(index)}>
        <Fragment />
      </div>
    </li>
  );
}
