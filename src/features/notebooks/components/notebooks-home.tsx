"use client";

import type { NotebookCard } from "@/src/features/notebooks/types";
import { useNotebookPages } from "@/src/features/notebooks/hooks/use-notebook-pages";
import { ActionButton } from "@/src/shared/ui/action-button";
import { CardFacts, CreateCard } from "@/src/shared/ui/card-parts";
import { CardGrid } from "@/src/shared/ui/card-grid";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import { formatWhen } from "@/src/shared/utils/format-date";
import { countOf } from "@/src/shared/utils/plural";
import { CreateNotebookDialog } from "./create-notebook-dialog";

/** `/rag` without `?chat=`: every notebook as a glass card, with "Crear nuevo cuaderno" first. */
export function NotebooksHome({ isCreating }: { isCreating: boolean }) {
  const { notebooks, phase, hasMore, loadMoreFailed, loadMore } = useNotebookPages();

  return (
    <>
      {phase === "loading" ? <NotebooksSkeleton /> : <NotebookShelf notebooks={notebooks} phase={phase} hasMore={hasMore} loadMoreFailed={loadMoreFailed} onLoadMore={loadMore} />}
      <CreateNotebookDialog isOpen={isCreating} />
    </>
  );
}

interface NotebookShelfProps {
  notebooks: NotebookCard[];
  phase: "failed" | "ready" | "loading-more";
  hasMore: boolean;
  loadMoreFailed: boolean;
  onLoadMore: () => Promise<void>;
}

function NotebookShelf({ notebooks, phase, hasMore, loadMoreFailed, onLoadMore }: NotebookShelfProps) {
  return (
    <div>
      <NotebooksHeadline />
      {phase === "failed" ? (
        <div className="mt-14 max-w-xl">
          <FormAlert>No se pudieron cargar tus cuadernos. Recarga la página.</FormAlert>
        </div>
      ) : (
        <>
          <NotebookGrid notebooks={notebooks} />
          {loadMoreFailed && (
            <div className="mx-auto mt-10 max-w-xl">
              <FormAlert>No se pudieron cargar más cuadernos. Intenta de nuevo.</FormAlert>
            </div>
          )}
          {hasMore && <LoadMoreButton isLoading={phase === "loading-more"} onLoadMore={onLoadMore} />}
        </>
      )}
    </div>
  );
}

function NotebooksHeadline() {
  return (
    <h1 className="max-w-5xl font-display text-4xl font-medium leading-display tracking-display text-balance sm:text-5xl">
      Tus cuadernos.
      <span className="block text-muted">Cada uno responde solo con sus fuentes.</span>
    </h1>
  );
}

/** The create card leads, so the grid always has its first-use action and never opens a row just for it. */
function NotebookGrid({ notebooks }: { notebooks: NotebookCard[] }) {
  return (
    <CardGrid cardCount={notebooks.length + 1} className="mt-14">
      <CreateCard href="/rag?new=1" title="Crear nuevo cuaderno" hint="Elige tus fuentes o sube un archivo." itemsBefore={0} />
      {notebooks.map((notebook) => (
        <NotebookCardLink key={notebook.id} notebook={notebook} />
      ))}
    </CardGrid>
  );
}

function NotebookCardLink({ notebook }: { notebook: NotebookCard }) {
  return (
    <li className="flex">
      <GlassCardLink href={`/rag?chat=${notebook.id}`} className="w-full">
        <p className="line-clamp-3 text-lg font-medium leading-snug tracking-tight">{notebook.title}</p>
        <CardFacts>
          {countOf(notebook.source_count, "fuente", "fuentes")} · {formatWhen(notebook.updated_at)}
        </CardFacts>
      </GlassCardLink>
    </li>
  );
}

function LoadMoreButton({ isLoading, onLoadMore }: { isLoading: boolean; onLoadMore: () => Promise<void> }) {
  return (
    <div className="mt-10 flex justify-center">
      <ActionButton variant="glass" disabled={isLoading} onClick={() => void onLoadMore()}>
        {isLoading ? "Cargando…" : "Cargar más"}
      </ActionButton>
    </div>
  );
}

const SKELETON_CARDS = 4;

function NotebooksSkeleton() {
  return (
    <div role="status" aria-label="Cargando tus cuadernos" className="motion-safe:animate-pulse">
      <div className="h-12 w-full max-w-sm rounded-full bg-glass-edge" />
      <div className="mt-3 h-12 w-full max-w-lg rounded-full bg-glass-edge" />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <Glass key={index} className="h-40" />
        ))}
      </div>
    </div>
  );
}
