import type { Document } from "@/src/features/documents/types";
import type { RecentDocument } from "./types";

/** A library document as the dashboard shows it: title, file type, status and pages. */
export function toRecentDocument(document: Document): RecentDocument {
  return {
    id: document.id,
    title: document.title,
    file_type: fileTypeOf(document),
    status: document.status,
    page_count: document.page_count,
    created_at: document.created_at,
  };
}

/** "PDF" or "PPTX" from the file name's extension, the MIME type as a fallback. */
function fileTypeOf(document: Document): string {
  const extension = document.file_name.split(".").pop();
  if (extension && extension !== document.file_name) return extension.toUpperCase();
  return document.mime_type.includes("presentation") ? "PPTX" : "PDF";
}
