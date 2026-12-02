import type { Document } from "@/src/features/documents/types";
import type { ChatSummary } from "@/src/features/rag/types";
import { fileTypeOf } from "@/src/shared/utils/file-type";
import type { ChatSource, ResumableChat } from "./types";

/** Two rows of four cards on desktop: the conversations are the dashboard's lead section. */
export const RESUMABLE_CHATS_LIMIT = 8;

/**
 * The newest conversations, each with the library documents it asks about. A document deleted since the chat
 * began is left out of its sources.
 */
export function toResumableChats(chats: ChatSummary[], library: Document[], limit = RESUMABLE_CHATS_LIMIT): ResumableChat[] {
  const sourcesById = new Map(library.map((document) => [document.id, toChatSource(document)]));

  return chats.slice(0, limit).map((chat) => ({
    id: chat.id,
    title: chat.title,
    updated_at: chat.updated_at,
    sources: chat.document_ids.flatMap((id) => sourcesById.get(id) ?? []),
  }));
}

function toChatSource(document: Document): ChatSource {
  return { id: document.id, title: document.title, file_type: fileTypeOf(document.file_name, document.mime_type) };
}
