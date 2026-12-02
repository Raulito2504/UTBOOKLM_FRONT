import { apiClient } from "@/src/shared/api/client";
import { USE_MOCK_DATA } from "@/src/shared/api/config";
import { getMockRagHistory } from "./mock";
import { delay } from "@/src/shared/utils/delay";
import type { ChatSummary } from "@/src/features/rag/types";

interface ApiChat {
  id: string;
  title: string;
  document_ids: string[];
  created_at: string;
  updated_at: string;
}

/** GET /api/v1/rag/chats: the student's conversations, newest activity first, without their messages. */
export async function listChats(): Promise<ChatSummary[]> {
  if (USE_MOCK_DATA) {
    await delay(200);
    return getMockRagHistory().map((item) => ({
      id: item.id,
      title: item.question,
      document_ids: item.doc_ids,
      updated_at: item.created_at,
    }));
  }
  const chats = await apiClient<ApiChat[]>("/rag/chats");
  return chats.map((chat) => ({
    id: chat.id,
    title: chat.title,
    document_ids: chat.document_ids,
    updated_at: chat.updated_at,
  }));
}
