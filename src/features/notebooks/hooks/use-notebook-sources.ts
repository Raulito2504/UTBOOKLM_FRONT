import { useCallback, useEffect, useState } from "react";
import { listNotebookSources, removeNotebookSource, updateNotebookSources } from "@/src/features/notebooks/api/service";
import { isProcessing } from "@/src/features/notebooks/sources";
import type { ChatNotebook, NotebookDocument } from "@/src/features/notebooks/types";

/** How often a notebook with a processing source asks again for its sources' state. */
const POLL_INTERVAL_MS = 3000;

type SourcesPhase = "loading" | "ready" | "failed";

interface NotebookSourcesInput {
  notebook: ChatNotebook;
  onNotebookChange: (notebook: ChatNotebook) => void;
}

export interface NotebookSources {
  sources: NotebookDocument[];
  phase: SourcesPhase;
  removingId: string | null;
  removeFailed: boolean;
  /** Appends documents to the notebook; throws when the back refuses, so the picker can say so. */
  addSources: (documentIds: string[]) => Promise<void>;
  removeSource: (documentId: string) => Promise<void>;
}

/**
 * The notebook's sources with their indexing state. While any source is still processing, the list is fetched
 * again every few seconds (one request carries every source's status and page count).
 */
export function useNotebookSources({ notebook, onNotebookChange }: NotebookSourcesInput): NotebookSources {
  const [sources, setSources] = useState<NotebookDocument[]>([]);
  const [phase, setPhase] = useState<SourcesPhase>("loading");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [removeFailed, setRemoveFailed] = useState(false);
  const notebookId = notebook.id;

  useEffect(() => {
    let isStale = false;
    listNotebookSources(notebookId)
      .then((loaded) => {
        if (isStale) return;
        setSources(loaded);
        setPhase("ready");
      })
      .catch(() => {
        if (!isStale) setPhase("failed");
      });
    return () => {
      isStale = true;
    };
  }, [notebookId]);

  /** A later refresh (polling, after adding) keeps the current list when it fails. */
  const reload = useCallback(async () => {
    try {
      setSources(await listNotebookSources(notebookId));
    } catch {
      // The next poll or action tries again; the list on screen stays valid meanwhile.
    }
  }, [notebookId]);

  usePollWhile(sources.some(isProcessing), reload);

  async function addSources(documentIds: string[]) {
    onNotebookChange(await updateNotebookSources(notebookId, documentIds));
    await reload();
  }

  async function removeSource(documentId: string) {
    setRemovingId(documentId);
    setRemoveFailed(false);
    try {
      await removeNotebookSource(notebookId, documentId);
      setSources((current) => current.filter((source) => source.id !== documentId));
      onNotebookChange({ ...notebook, document_ids: notebook.document_ids.filter((id) => id !== documentId) });
    } catch {
      setRemoveFailed(true);
    } finally {
      setRemovingId(null);
    }
  }

  return { sources, phase, removingId, removeFailed, addSources, removeSource };
}

function usePollWhile(isActive: boolean, poll: () => Promise<void>) {
  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => void poll(), POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isActive, poll]);
}
