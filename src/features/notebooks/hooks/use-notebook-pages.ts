import { useEffect, useState } from "react";
import { listNotebooks } from "@/src/features/notebooks/api/service";
import type { NotebookCard } from "@/src/features/notebooks/types";

/** Fills whole rows at the usual column counts (2, 3, 4, 6 or 8 per row). */
export const NOTEBOOKS_PAGE_SIZE = 24;

type NotebookPagesPhase = "loading" | "failed" | "ready" | "loading-more";

interface NotebookPagesState {
  notebooks: NotebookCard[];
  phase: NotebookPagesPhase;
  /** A full page came back, so the next one may hold more. */
  hasMore: boolean;
  loadMoreFailed: boolean;
}

interface NotebookPages extends NotebookPagesState {
  loadMore: () => Promise<void>;
  /** Swaps in a notebook the student changed (renamed) from its card. */
  replaceNotebook: (changed: NotebookCard) => void;
  /** Drops a notebook the student deleted from its card. */
  removeNotebook: (notebookId: string) => void;
}

/** The student's notebooks, newest first, one page at a time. */
export function useNotebookPages(): NotebookPages {
  const [state, setState] = useState<NotebookPagesState>({ notebooks: [], phase: "loading", hasMore: false, loadMoreFailed: false });

  useEffect(() => {
    let isStale = false;

    listNotebooks(NOTEBOOKS_PAGE_SIZE, 0)
      .then((page) => {
        if (!isStale) setState(withPage([], page));
      })
      .catch(() => {
        if (!isStale) setState({ notebooks: [], phase: "failed", hasMore: false, loadMoreFailed: false });
      });

    return () => {
      isStale = true;
    };
  }, []);

  async function loadMore() {
    setState((current) => ({ ...current, phase: "loading-more", loadMoreFailed: false }));
    try {
      const page = await listNotebooks(NOTEBOOKS_PAGE_SIZE, state.notebooks.length);
      setState((current) => withPage(current.notebooks, page));
    } catch {
      setState((current) => ({ ...current, phase: "ready", loadMoreFailed: true }));
    }
  }

  function replaceNotebook(changed: NotebookCard) {
    setState((current) => ({ ...current, notebooks: current.notebooks.map((notebook) => (notebook.id === changed.id ? changed : notebook)) }));
  }

  /** The next page's offset is the loaded count, so dropping one here keeps "Cargar más" from skipping a notebook. */
  function removeNotebook(notebookId: string) {
    setState((current) => ({ ...current, notebooks: current.notebooks.filter((notebook) => notebook.id !== notebookId) }));
  }

  return { ...state, loadMore, replaceNotebook, removeNotebook };
}

function withPage(loaded: NotebookCard[], page: NotebookCard[]): NotebookPagesState {
  return { notebooks: [...loaded, ...page], phase: "ready", hasMore: page.length === NOTEBOOKS_PAGE_SIZE, loadMoreFailed: false };
}
