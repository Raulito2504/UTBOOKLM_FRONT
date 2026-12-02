import { useEffect, useState } from "react";
import { listLibraryDocuments, uploadNotebookSource } from "@/src/features/notebooks/api/service";
import type { NotebookDocument } from "@/src/features/notebooks/types";
import { ApiError } from "@/src/shared/api/client";

type LibraryPhase = "loading" | "ready" | "failed";

interface SourcePickerInput {
  /** Documents already in the notebook: they are not offered again. */
  excludedIds: string[];
  /** How many documents may still be chosen. */
  capacity: number;
}

interface SourcePicker {
  /** Uploaded documents first (still processing), then the library's ready documents. */
  candidates: NotebookDocument[];
  libraryPhase: LibraryPhase;
  /** The chosen documents in the order they were chosen: the first one names a new notebook. */
  chosen: NotebookDocument[];
  isChosen: (documentId: string) => boolean;
  isFull: boolean;
  toggle: (documentId: string) => void;
  uploadingName: string | null;
  uploadError: string | null;
  upload: (file: File) => Promise<void>;
}

/** The state of "Elige tus fuentes": the library to choose from, the choice, and uploads made right there. */
export function useSourcePicker({ excludedIds, capacity }: SourcePickerInput): SourcePicker {
  const [library, setLibrary] = useState<NotebookDocument[]>([]);
  const [libraryPhase, setLibraryPhase] = useState<LibraryPhase>("loading");
  const [uploads, setUploads] = useState<NotebookDocument[]>([]);
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [uploadingName, setUploadingName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    let isStale = false;
    listLibraryDocuments()
      .then((documents) => {
        if (isStale) return;
        setLibrary(documents);
        setLibraryPhase("ready");
      })
      .catch(() => {
        if (!isStale) setLibraryPhase("failed");
      });
    return () => {
      isStale = true;
    };
  }, []);

  const candidates = withoutDuplicates([...uploads, ...library.filter((document) => document.status === "ready")]).filter(
    (document) => !excludedIds.includes(document.id),
  );
  const chosen = chosenIds.flatMap((id) => candidates.find((document) => document.id === id) ?? []);
  const isFull = chosenIds.length >= capacity;

  function toggle(documentId: string) {
    setChosenIds((current) => (current.includes(documentId) ? current.filter((id) => id !== documentId) : [...current, documentId]));
  }

  async function upload(file: File) {
    setUploadingName(file.name);
    setUploadError(null);
    try {
      const document = await uploadNotebookSource(file);
      setUploads((current) => [document, ...current]);
      setChosenIds((current) => (current.length < capacity ? [...current, document.id] : current));
    } catch (error) {
      setUploadError(uploadErrorMessage(error));
    } finally {
      setUploadingName(null);
    }
  }

  return { candidates, libraryPhase, chosen, isChosen: (id) => chosenIds.includes(id), isFull, toggle, uploadingName, uploadError, upload };
}

function withoutDuplicates(documents: NotebookDocument[]): NotebookDocument[] {
  return documents.filter((document, index) => documents.findIndex((other) => other.id === document.id) === index);
}

/** A 4xx means the file itself was refused (type, size, pages); anything else is worth retrying. */
function uploadErrorMessage(error: unknown): string {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
    return "No se pudo subir ese archivo. Usa PDF, PPTX, MD o TXT de hasta 50 MB.";
  }
  return "No se pudo subir el archivo. Intenta de nuevo.";
}
