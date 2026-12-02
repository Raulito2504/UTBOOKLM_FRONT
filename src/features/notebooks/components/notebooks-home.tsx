"use client";

import { useState } from "react";
import type { NotebookCard } from "@/src/features/notebooks/types";
import { useNotebookPages } from "@/src/features/notebooks/hooks/use-notebook-pages";
import { ActionButton } from "@/src/shared/ui/action-button";
import { CardFacts, CreateCard } from "@/src/shared/ui/card-parts";
import { FillCardGrid } from "@/src/shared/ui/card-grid";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import { formatWhen } from "@/src/shared/utils/format-date";
import { countOf } from "@/src/shared/utils/plural";
import { CreateNotebookDialog } from "./create-notebook-dialog";
import { DeleteNotebookDialog } from "./delete-notebook-dialog";
import { NotebookMenu } from "./notebook-menu";
import { RenameNotebookDialog } from "./rename-notebook-dialog";

/** `/rag` without `?chat=`: every notebook as a glass card, with "Crear nuevo cuaderno" first. */
export function NotebooksHome({ isCreating }: { isCreating: boolean }) {
  const { notebooks, phase, hasMore, loadMoreFailed, loadMore, replaceNotebook, removeNotebook } = useNotebookPages();

  return (
    <>
      {phase === "loading" ? (
        <NotebooksSkeleton />
      ) : (
        <NotebookShelf
          notebooks={notebooks}
          phase={phase}
          hasMore={hasMore}
          loadMoreFailed={loadMoreFailed}
          onLoadMore={loadMore}
          onNotebookRenamed={replaceNotebook}
          onNotebookDeleted={removeNotebook}
        />
      )}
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
  onNotebookRenamed: (renamed: NotebookCard) => void;
  onNotebookDeleted: (notebookId: string) => void;
}

function NotebookShelf({ notebooks, phase, hasMore, loadMoreFailed, onLoadMore, onNotebookRenamed, onNotebookDeleted }: NotebookShelfProps) {
  return (
    <div>
      <NotebooksHeadline />
      {phase === "failed" ? (
        <div className="mt-14 max-w-xl">
          <FormAlert>No se pudieron cargar tus cuadernos. Recarga la página.</FormAlert>
        </div>
      ) : (
        <>
          <NotebookGrid notebooks={notebooks} onNotebookRenamed={onNotebookRenamed} onNotebookDeleted={onNotebookDeleted} />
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

interface NotebookGridProps {
  notebooks: NotebookCard[];
  onNotebookRenamed: (renamed: NotebookCard) => void;
  onNotebookDeleted: (notebookId: string) => void;
}

/**
 * The create card leads, so the grid always has its first-use action and never opens a row just for it. Each card's
 * "⋯" renames or deletes its notebook in place, without opening it.
 */
function NotebookGrid({ notebooks, onNotebookRenamed, onNotebookDeleted }: NotebookGridProps) {
  const [renaming, setRenaming] = useState<NotebookCard | null>(null);
  const [deleting, setDeleting] = useState<NotebookCard | null>(null);

  function dropDeleted(notebookId: string) {
    setDeleting(null);
    onNotebookDeleted(notebookId);
  }

  return (
    <>
      <FillCardGrid cardCount={notebooks.length + 1} className="mt-14">
        <CreateCard href="/rag?new=1" title="Crear nuevo cuaderno" hint="Elige tus fuentes o sube un archivo." itemsBefore={0} />
        {notebooks.map((notebook) => (
          <NotebookCardItem key={notebook.id} notebook={notebook} onRename={() => setRenaming(notebook)} onDelete={() => setDeleting(notebook)} />
        ))}
      </FillCardGrid>
      {renaming && <RenameNotebookDialog key={renaming.id} notebook={renaming} onClose={() => setRenaming(null)} onRenamed={onNotebookRenamed} />}
      {deleting && (
        <DeleteNotebookDialog notebook={deleting} isOpen onClose={() => setDeleting(null)} onDeleted={() => dropDeleted(deleting.id)} />
      )}
    </>
  );
}

interface NotebookCardItemProps {
  notebook: NotebookCard;
  onRename: () => void;
  onDelete: () => void;
}

/** The menu sits beside the card's link, laid over its corner: a button inside an `<a>` is invalid HTML and would navigate. */
function NotebookCardItem({ notebook, onRename, onDelete }: NotebookCardItemProps) {
  return (
    <li className="relative flex">
      <GlassCardLink href={`/rag?chat=${notebook.id}`} className="w-full">
        <p className="line-clamp-3 pr-8 text-lg font-medium leading-snug tracking-tight">{notebook.title}</p>
        <CardFacts>
          {countOf(notebook.source_count, "fuente", "fuentes")} · {formatWhen(notebook.updated_at)}
        </CardFacts>
      </GlassCardLink>
      <div className="absolute right-3 top-3">
        <NotebookMenu triggerLabel={`Opciones de ${notebook.title}`} onRename={onRename} onDelete={onDelete} />
      </div>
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
      <div className="mt-14 grid grid-cols-fill-cards gap-4">
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <Glass key={index} className="h-40" />
        ))}
      </div>
    </div>
  );
}
