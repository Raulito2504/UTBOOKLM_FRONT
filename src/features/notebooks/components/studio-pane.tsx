"use client";

import Link from "next/link";
import type { GeneratedItem, GeneratedPhase, NotebookStudio, StudioAction } from "@/src/features/notebooks/hooks/use-notebook-studio";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { StatusDot } from "@/src/shared/ui/status-dot";
import { formatWhen } from "@/src/shared/utils/format-date";
import { countOf } from "@/src/shared/utils/plural";

interface StudioPaneProps {
  studio: NotebookStudio;
  /** Why nothing can be generated yet (no ready source); `null` when it can. */
  blockedReason: string | null;
  isSummarizing: boolean;
  /** The conversation answers one question at a time: the summary waits for it. */
  isConversationBusy: boolean;
  onSummarize: () => void;
}

const FAILURE_MESSAGES: Record<StudioAction, string> = {
  flashcards: "No se pudieron generar las flashcards. Intenta de nuevo.",
  exam: "No se pudo generar el examen. Intenta de nuevo.",
};

/** Study tools on the notebook's sources: a cited summary in the conversation, flashcards, a practice exam. */
export function StudioPane({ studio, blockedReason, isSummarizing, isConversationBusy, onSummarize }: StudioPaneProps) {
  const isBlocked = blockedReason !== null;

  return (
    <div className="flex flex-1 flex-col">
      <h2 className="text-lg font-medium tracking-tight">Studio</h2>
      <ul className="mt-4 flex flex-col gap-2">
        <StudioTile
          title="Resumen"
          detail="Un resumen citado, en la conversación"
          runningLabel="Resumiendo…"
          isRunning={isSummarizing}
          isDisabled={isBlocked || isConversationBusy}
          onRun={onSummarize}
        />
        <StudioTile
          title="Flashcards"
          detail="10 tarjetas de repaso"
          runningLabel="Generando…"
          isRunning={studio.runningAction === "flashcards"}
          isDisabled={isBlocked || studio.runningAction !== null}
          onRun={() => void studio.generate("flashcards")}
        />
        <StudioTile
          title="Examen"
          detail="10 preguntas de práctica"
          runningLabel="Generando…"
          isRunning={studio.runningAction === "exam"}
          isDisabled={isBlocked || studio.runningAction !== null}
          onRun={() => void studio.generate("exam")}
        />
      </ul>
      {isBlocked && <p className="mt-3 text-sm text-muted">{blockedReason}</p>}
      {studio.failedAction && (
        <div className="mt-4">
          <FormAlert>{FAILURE_MESSAGES[studio.failedAction]}</FormAlert>
        </div>
      )}
      <GeneratedList items={studio.generated} phase={studio.generatedPhase} />
    </div>
  );
}

interface StudioTileProps {
  title: string;
  detail: string;
  runningLabel: string;
  isRunning: boolean;
  isDisabled: boolean;
  onRun: () => void;
}

function StudioTile({ title, detail, runningLabel, isRunning, isDisabled, onRun }: StudioTileProps) {
  return (
    <li>
      <button type="button" onClick={onRun} disabled={isDisabled} className="group w-full rounded-2xl text-left disabled:cursor-not-allowed">
        <Glass layer="inner" shape="tile" className="relative flex flex-col gap-1 p-4 group-disabled:opacity-60">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-colors duration-300 group-enabled:group-hover:bg-foreground/5"
          />
          <span className="text-sm font-medium">{title}</span>
          {isRunning ? (
            <span role="status" className="flex items-center gap-2 font-data text-xs text-muted">
              <StatusDot tone="pending" />
              {runningLabel}
            </span>
          ) : (
            <span className="text-sm text-muted">{detail}</span>
          )}
        </Glass>
      </button>
    </li>
  );
}

function GeneratedList({ items, phase }: { items: GeneratedItem[]; phase: GeneratedPhase }) {
  return (
    <section aria-labelledby="studio-generated-title" className="mt-8">
      <h3 id="studio-generated-title" className="text-sm font-medium">
        Generados
      </h3>
      {phase === "loading" && <p className="mt-3 text-sm text-muted">Cargando…</p>}
      {phase === "failed" && (
        <div className="mt-3">
          <FormAlert>No se pudo cargar lo generado. Recarga la página.</FormAlert>
        </div>
      )}
      {phase === "ready" && items.length === 0 && <p className="mt-3 text-sm text-muted">Tus flashcards y exámenes de este cuaderno aparecen aquí.</p>}
      {items.length > 0 && (
        <ul className="mt-2 flex flex-col">
          {items.map((item) => (
            <li key={`${item.kind}-${item.id}`}>
              <Link href={generatedHref(item)} className="flex flex-col gap-1 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-glass-edge">
                <span className="line-clamp-2 text-sm">{item.kind === "deck" ? `Mazo: ${item.title}` : `Examen: ${item.title}`}</span>
                <span className="font-data text-xs text-muted">{generatedFacts(item)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function generatedHref(item: GeneratedItem): string {
  return item.kind === "deck" ? `/flashcards?deck=${item.id}` : `/flashcards?exam=${item.id}`;
}

/** "10 tarjetas · hace 2 h" for a deck, the time alone for an exam (the back does not count its questions). */
function generatedFacts(item: GeneratedItem): string {
  const when = formatWhen(item.createdAt);
  return item.kind === "deck" ? `${countOf(item.cardCount, "tarjeta", "tarjetas")} · ${when}` : when;
}
