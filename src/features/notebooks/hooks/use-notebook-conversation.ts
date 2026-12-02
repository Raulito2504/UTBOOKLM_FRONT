import { useEffect, useState } from "react";
import { listNotebookMessages, sendNotebookMessage } from "@/src/features/notebooks/api/service";
import type { ChatMessage } from "@/src/features/notebooks/types";
import { ApiError } from "@/src/shared/api/client";

type ConversationPhase = "loading" | "ready" | "failed";

export interface NotebookConversation {
  messages: ChatMessage[];
  phase: ConversationPhase;
  /** The question waiting for its answer, shown as the student's turn meanwhile. */
  pendingQuestion: string | null;
  sendError: string | null;
  /** How long the last answer took in this visit, measured in the browser. */
  lastAnswerSeconds: number | null;
  /** Resolves `false` when the question was not answered, so the composer can give it back. */
  send: (question: string) => Promise<boolean>;
}

/** The notebook's multi-turn conversation: its history, and one question at a time. */
export function useNotebookConversation(notebookId: string): NotebookConversation {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [phase, setPhase] = useState<ConversationPhase>("loading");
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [lastAnswerSeconds, setLastAnswerSeconds] = useState<number | null>(null);

  useEffect(() => {
    let isStale = false;
    listNotebookMessages(notebookId)
      .then((history) => {
        if (isStale) return;
        setMessages(history);
        setPhase("ready");
      })
      .catch(() => {
        if (!isStale) setPhase("failed");
      });
    return () => {
      isStale = true;
    };
  }, [notebookId]);

  async function send(question: string) {
    setPendingQuestion(question);
    setSendError(null);
    const startedAt = performance.now();
    try {
      const { user_message, assistant_message } = await sendNotebookMessage(notebookId, question);
      setMessages((current) => [...current, user_message, assistant_message]);
      setLastAnswerSeconds((performance.now() - startedAt) / 1000);
      return true;
    } catch (error) {
      setSendError(sendErrorMessage(error));
      return false;
    } finally {
      setPendingQuestion(null);
    }
  }

  return { messages, phase, pendingQuestion, sendError, lastAnswerSeconds, send };
}

function sendErrorMessage(error: unknown): string {
  if (error instanceof ApiError && error.errorCode === "rag_context_empty") return "Tus fuentes aún no están indexadas.";
  if (error instanceof ApiError && error.status === 503) return "La IA no respondió. Intenta de nuevo.";
  return "No se pudo enviar tu pregunta. Intenta de nuevo.";
}
