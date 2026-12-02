"use client";

import { useNotebook } from "@/src/features/notebooks/hooks/use-notebook";
import { ActionLink } from "@/src/shared/ui/action-link";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { NotebookWorkspace } from "./notebook-workspace";

/** `/rag?chat=<id>`: one notebook, or a way back home when it does not exist for this student. */
export function NotebookView({ notebookId }: { notebookId: string }) {
  const { state, replaceNotebook } = useNotebook(notebookId);

  if (state.phase === "loading") return <NotebookSkeleton />;
  if (state.phase === "not-found") return <NotebookNotFound />;
  if (state.phase === "failed") return <FormAlert>No se pudo abrir el cuaderno. Recarga la página.</FormAlert>;

  return <NotebookWorkspace notebook={state.notebook} onNotebookChange={replaceNotebook} />;
}

function NotebookNotFound() {
  return (
    <div>
      <h1 className="max-w-5xl font-display text-4xl font-medium leading-display tracking-display text-balance sm:text-5xl">
        No encontramos este cuaderno.
        <span className="block text-muted">Puede que se haya borrado o que no sea tuyo.</span>
      </h1>
      <ActionLink href="/rag" className="mt-10">
        Ver mis cuadernos
      </ActionLink>
    </div>
  );
}

/** The three panes' silhouette (one on mobile), so the layout does not jump when the notebook arrives. */
function NotebookSkeleton() {
  return (
    <div role="status" aria-label="Abriendo el cuaderno" className="grid gap-4 motion-safe:animate-pulse lg:h-workspace lg:grid-cols-4">
      <Glass className="hidden lg:block" />
      <Glass className="min-h-96 lg:col-span-2 lg:min-h-0" />
      <Glass className="hidden lg:block" />
    </div>
  );
}
