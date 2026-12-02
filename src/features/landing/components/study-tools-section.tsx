import type { ReactNode } from "react";
import { Glass } from "@/src/shared/ui/glass";
import { ScrollScene } from "@/src/shared/ui/scroll-scene";
import {
  type DocumentStatus,
  demoExamQuestion,
  demoFlashcard,
  demoLibrary,
  demoSummary,
} from "../demo-content";
import { examChoiceSlice, flashcardFlipSlice } from "../story-timing";
import { SectionGlow } from "@/src/shared/ui/section-glow";

/** A bento of the other study tools, each tile a working piece of the app with demo content. */
export function StudyToolsSection() {
  return (
    <section aria-labelledby="tools-title" className="relative isolate mx-auto max-w-6xl px-6 py-20 lg:pb-24 lg:pt-16">
      <h2
        id="tools-title"
        className="max-w-2xl text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl lg:text-6xl"
      >
        Todo para estudiar.
        <span className="block text-muted">Con lo que ya subiste.</span>
      </h2>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
        Genera flashcards y exámenes de práctica con IA a partir de tus documentos, y pide un resumen cuando lo
        necesites.
      </p>
      <div className="relative mt-16">
        <SectionGlow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <ScrollScene kind="cover" className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-2">
          <FlashcardTile />
          <ExamTile />
          <LibraryTile />
          <SummaryTile />
        </ScrollScene>
      </div>
      <p className="mt-4 text-center font-data text-xs text-muted">Contenido de ejemplo</p>
    </section>
  );
}

function TileHeading({ title, detail }: { title: string; detail: string }) {
  return (
    <div>
      <h3 className="text-xl font-medium tracking-tight">{title}</h3>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </div>
  );
}

function FlashcardTile() {
  return (
    <Glass as="article" className="flex flex-col gap-8 p-6 lg:row-span-2">
      <TileHeading title="Flashcards" detail="Definición, concepto o aplicación, generadas de tu documento." />
      <div className="flex-1 perspective-distant">
        <div className="scene-part scene-flip relative h-full min-h-72 transform-3d" style={flashcardFlipSlice()}>
          <CardFace>
            <p className="font-data text-xs text-muted">{demoFlashcard.type}</p>
            <p className="text-2xl font-medium leading-snug">{demoFlashcard.question}</p>
          </CardFace>
          <CardFace isBack>
            <p className="font-data text-xs text-muted">Respuesta</p>
            <p className="text-xl font-medium leading-snug">{demoFlashcard.answer}</p>
            <p className="font-data text-xs text-muted">{demoFlashcard.document}</p>
          </CardFace>
        </div>
      </div>
      <ReviewActions />
    </Glass>
  );
}

function CardFace({ children, isBack = false }: { children: ReactNode; isBack?: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between py-2 backface-hidden ${isBack ? "rotate-y-180" : ""}`}
    >
      {children}
    </div>
  );
}

function ReviewActions() {
  return (
    <ul className="grid grid-cols-3 gap-2 text-center text-sm">
      {["Incorrecta", "Saltar", "Correcta"].map((result) => (
        <li key={result} className="rounded-full border border-glass-edge py-2 text-muted">
          {result}
        </li>
      ))}
    </ul>
  );
}

function ExamTile() {
  const exam = demoExamQuestion;
  return (
    <Glass as="article" className="flex flex-col gap-6 p-6 lg:col-span-2">
      <TileHeading title="Exámenes de práctica" detail="10 preguntas: opción múltiple, verdadero o falso y abiertas." />
      <div>
        <p className="font-data text-xs text-muted">
          {exam.examTitle} · pregunta {exam.position} de {exam.questionCount}
        </p>
        <p className="mt-3 text-xl font-medium leading-snug">{exam.prompt}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-3">
          {exam.options.map((option) => (
            <ExamOption key={option} label={option} isChosen={option === exam.chosenOption} />
          ))}
        </ul>
      </div>
    </Glass>
  );
}

function ExamOption({ label, isChosen }: { label: string; isChosen: boolean }) {
  return (
    <li className="relative flex items-center gap-3 rounded-2xl border border-glass-edge px-4 py-3">
      <span className="relative flex size-4 items-center justify-center rounded-full border border-muted">
        {isChosen && (
          <span className="scene-part scene-fill size-2 rounded-full bg-foreground" style={examChoiceSlice()} />
        )}
      </span>
      {label}
      {isChosen && (
        <span
          className="scene-part scene-fade absolute inset-0 rounded-2xl border border-foreground"
          style={examChoiceSlice()}
        />
      )}
    </li>
  );
}

function LibraryTile() {
  return (
    <Glass as="article" className="flex flex-col gap-6 p-6">
      <TileHeading title="Tu biblioteca" detail="Sube PDF o PPTX; se indexa para que puedas preguntarle." />
      <ul className="flex flex-col gap-3">
        {demoLibrary.map((document) => (
          <li key={document.title} className="flex items-center gap-3 text-sm">
            <span className="rounded-md bg-foreground px-1.5 py-0.5 font-data text-2xs font-medium text-on-solid">
              {document.fileType}
            </span>
            <span className="min-w-0 flex-1 truncate">{document.title}</span>
            <StatusBadge status={document.status} />
          </li>
        ))}
      </ul>
    </Glass>
  );
}

function StatusBadge({ status }: { status: DocumentStatus }) {
  const isProcessing = status === "Procesando";
  return (
    <span className="flex shrink-0 items-center gap-1.5 font-data text-xs text-muted">
      <span className={`size-1.5 rounded-full bg-foreground ${isProcessing ? "motion-safe:animate-pulse" : ""}`} />
      {status}
    </span>
  );
}

function SummaryTile() {
  return (
    <Glass as="article" className="flex flex-col gap-6 p-6">
      <TileHeading title="Resumen" detail="Lo esencial de los documentos que elijas." />
      <ul className="flex flex-col gap-2 text-sm leading-relaxed text-foreground/80">
        {demoSummary.map((line) => (
          <li key={line} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
            {line}
          </li>
        ))}
      </ul>
    </Glass>
  );
}
