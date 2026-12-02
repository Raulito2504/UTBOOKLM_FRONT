import type { StatusTone } from "@/src/shared/ui/status-dot";
import type { NotebookDocument } from "./types";

/** The back's `rag_max_chat_documents`. */
export const MAX_NOTEBOOK_SOURCES = 10;

/** The back's `DOCUMENT_ALLOWED_EXTENSIONS`, for the file input's `accept`. */
export const UPLOADABLE_FILE_TYPES = ".pdf,.pptx,.md,.txt";

/** A new notebook is named after its first source: "Patrones de diseño.pdf" becomes "Patrones de diseño". */
export function notebookTitleFrom(document: NotebookDocument): string {
  const withoutExtension = document.title.replace(/\.(pdf|pptx|md|txt)$/i, "").trim();
  return withoutExtension || document.title;
}

export function isProcessing(document: NotebookDocument): boolean {
  return document.status === "processing";
}

/** "42 págs", "1 pág"; empty while the page count is not known yet. */
export function pagesLabel(document: NotebookDocument): string {
  if (document.page_count < 1) return "";
  return document.page_count === 1 ? "1 pág" : `${document.page_count} págs`;
}

/** The mono status line of a source: "Indexado · 42 págs", "Procesando" or "Error". */
export function statusLabel(document: NotebookDocument): string {
  if (document.status === "processing") return "Procesando";
  if (document.status === "failed") return "Error";
  const pages = pagesLabel(document);
  return pages ? `Indexado · ${pages}` : "Indexado";
}

export function statusTone(document: NotebookDocument): StatusTone {
  if (document.status === "processing") return "pending";
  return document.status === "failed" ? "failed" : "done";
}

/**
 * Answers, summaries and generated practice use only indexed sources. Without one, this says why the student has to
 * wait; `null` when at least one source is ready.
 */
export function noReadySourceReason(sources: NotebookDocument[]): string | null {
  if (sources.some((source) => source.status === "ready")) return null;
  if (sources.length === 0) return "Agrega una fuente para empezar.";
  if (sources.some(isProcessing)) return "Tus fuentes se están indexando. Podrás usarlas en cuanto una esté lista.";
  return "Ninguna fuente se pudo indexar. Agrega otra para empezar.";
}
