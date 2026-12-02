import { useEffect, useState } from "react";
import { listNotebooks } from "@/src/features/notebooks/api/service";
import type { NotebookCard } from "@/src/features/notebooks/types";

/** Six rows of four cards on desktop. */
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

  return { ...state, loadMore };
}

function withPage(loaded: NotebookCard[], page: NotebookCard[]): NotebookPagesState {
  return { notebooks: [...loaded, ...page], phase: "ready", hasMore: page.length === NOTEBOOKS_PAGE_SIZE, loadMoreFailed: false };
}
