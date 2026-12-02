import { useEffect, useState } from "react";
import { getNotebook } from "@/src/features/notebooks/api/service";
import type { ChatNotebook } from "@/src/features/notebooks/types";
import { ApiError } from "@/src/shared/api/client";

type NotebookState =
  | { phase: "loading" }
  | { phase: "ready"; notebook: ChatNotebook }
  | { phase: "not-found" }
  | { phase: "failed" };

interface LoadedNotebook {
  state: NotebookState;
  /** Shows a changed notebook (a new title) without fetching it again. */
  replaceNotebook: (notebook: ChatNotebook) => void;
}

/**
 * One notebook by id. An unknown id, someone else's notebook (both 404) and an id that is not a UUID (422 from the
 * path validation) all read as "not found": the student only sees their own notebooks.
 */
export function useNotebook(notebookId: string): LoadedNotebook {
  const [state, setState] = useState<NotebookState>({ phase: "loading" });

  useEffect(() => {
    let isStale = false;

    getNotebook(notebookId)
      .then((notebook) => {
        if (!isStale) setState({ phase: "ready", notebook });
      })
      .catch((error: unknown) => {
        if (!isStale) setState({ phase: isMissingNotebook(error) ? "not-found" : "failed" });
      });

    return () => {
      isStale = true;
    };
  }, [notebookId]);

  return { state, replaceNotebook: (notebook) => setState({ phase: "ready", notebook }) };
}

function isMissingNotebook(error: unknown): boolean {
  return error instanceof ApiError && (error.status === 404 || error.status === 422);
}
