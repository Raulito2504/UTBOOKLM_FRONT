"use client";

import { useState } from "react";
import type { NotebookSources } from "@/src/features/notebooks/hooks/use-notebook-sources";
import { MAX_NOTEBOOK_SOURCES, statusLabel, statusTone } from "@/src/features/notebooks/sources";
import type { NotebookDocument } from "@/src/features/notebooks/types";
import { ActionButton } from "@/src/shared/ui/action-button";
import { FileTypeTag } from "@/src/shared/ui/file-type-tag";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { CloseIcon } from "@/src/shared/ui/icons";
import { StatusDot } from "@/src/shared/ui/status-dot";
import { fileTypeOf } from "@/src/shared/utils/file-type";
import { SourcePickerDialog } from "./source-picker-dialog";

/** The notebook's sources: each with its indexing state and a remove button, and "Agregar fuentes" up to ten. */
export function SourcesPane({ sources: notebookSources }: { sources: NotebookSources }) {
  const { sources, phase, removingId, removeFailed, addSources, removeSource } = notebookSources;
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const isFull = sources.length >= MAX_NOTEBOOK_SOURCES;

  async function addChosen(chosen: NotebookDocument[]) {
    await addSources(chosen.map((document) => document.id));
    setIsPickerOpen(false);
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-medium tracking-tight">Fuentes</h2>
        <p className="font-data text-xs text-muted">
          {sources.length} de {MAX_NOTEBOOK_SOURCES}
        </p>
      </div>
      <ActionButton variant="outline" size="sm" className="mt-4 w-full" disabled={phase !== "ready" || isFull} onClick={() => setIsPickerOpen(true)}>
        Agregar fuentes
      </ActionButton>
      <SourceList sources={sources} phase={phase} removingId={removingId} onRemove={removeSource} />
      {removeFailed && (
        <div className="mt-4">
          <FormAlert>No se pudo quitar la fuente. Intenta de nuevo.</FormAlert>
        </div>
      )}
      <p className="mt-auto pt-6 text-sm text-muted">Indexar tarda ~1 min por cada 100 fragmentos.</p>
      <SourcePickerDialog
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        excludedIds={sources.map((source) => source.id)}
        confirmLabel="Agregar"
        busyLabel="Agregando…"
        failureMessage="No se pudieron agregar las fuentes. Intenta de nuevo."
        onConfirm={addChosen}
      />
    </div>
  );
}

interface SourceListProps {
  sources: NotebookDocument[];
  phase: "loading" | "ready" | "failed";
  removingId: string | null;
  onRemove: (documentId: string) => Promise<void>;
}

function SourceList({ sources, phase, removingId, onRemove }: SourceListProps) {
  if (phase === "loading") return <SourceListSkeleton />;
  if (phase === "failed") {
    return (
      <div className="mt-4">
        <FormAlert>No se pudieron cargar las fuentes. Recarga la página.</FormAlert>
      </div>
    );
  }
  if (sources.length === 0) {
    return <p className="mt-4 text-sm text-muted">Este cuaderno no tiene fuentes. Agrega al menos una para preguntar.</p>;
  }

  return (
    <ul aria-label="Fuentes del cuaderno" className="mt-4 flex flex-col gap-2">
      {sources.map((source) => (
        <SourceRow key={source.id} source={source} isRemoving={removingId === source.id} onRemove={() => void onRemove(source.id)} />
      ))}
    </ul>
  );
}

function SourceRow({ source, isRemoving, onRemove }: { source: NotebookDocument; isRemoving: boolean; onRemove: () => void }) {
  return (
    <li>
      <Glass layer="inner" shape="tile" className={`flex items-start gap-3 p-3 transition-opacity duration-300 ${isRemoving ? "opacity-60" : ""}`}>
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start gap-2">
            <span className="mt-0.5 flex shrink-0">
              <FileTypeTag type={fileTypeOf(source.original_filename ?? source.title, source.mime_type)} />
            </span>
            <p className="line-clamp-2 text-sm font-medium break-words" title={source.title}>
              {source.title}
            </p>
          </div>
          <p className="mt-2 flex items-center gap-2 font-data text-xs text-muted">
            <StatusDot tone={statusTone(source)} />
            {statusLabel(source)}
          </p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          disabled={isRemoving}
          aria-label={`Quitar ${source.title}`}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-glass-edge hover:text-foreground disabled:cursor-not-allowed"
        >
          <CloseIcon className="size-4" />
        </button>
      </Glass>
    </li>
  );
}

const SKELETON_ROWS = 2;

function SourceListSkeleton() {
  return (
    <div role="status" aria-label="Cargando fuentes" className="mt-4 flex flex-col gap-2 motion-safe:animate-pulse">
      {Array.from({ length: SKELETON_ROWS }, (_, index) => (
        <Glass key={index} layer="inner" shape="tile" className="h-16" />
      ))}
    </div>
  );
}
