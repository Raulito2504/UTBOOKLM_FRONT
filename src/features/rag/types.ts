export interface RagSource {
  chunk_id: string;
  document_title: string;
  page: number;
  excerpt: string;
}

export interface RagQuery {
  id: string;
  question: string;
  answer: string;
  sources: RagSource[];
  doc_ids: string[];
  created_at: string;
}

/** A conversation as listed by `GET /rag/chats` (newest activity first); its title is the first question. */
export interface ChatSummary {
  id: string;
  title: string;
  document_ids: string[];
  updated_at: string;
}
