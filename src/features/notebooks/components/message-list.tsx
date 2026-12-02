"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/src/features/notebooks/types";
import { StatusDot } from "@/src/shared/ui/status-dot";
import { AnswerBlock } from "./answer-block";

interface MessageListProps {
  messages: ChatMessage[];
  pendingQuestion: string | null;
  sourceTitles: ReadonlyMap<string, string>;
}

/**
 * The conversation, oldest first. It is a log region, so assistive tech announces each new turn politely. The history
 * opens at its newest turn inside the pane (from `lg`, where the pane scrolls on its own; on mobile the page stays at
 * the top), and each new turn is brought into view.
 */
export function MessageList({ messages, pendingQuestion, sourceTitles }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);
  /** Turns already on screen: an effect that runs twice (StrictMode) must not read as a new turn. */
  const shownTurns = useRef<number | null>(null);

  useEffect(() => {
    const turns = messages.length + (pendingQuestion === null ? 0 : 1);
    if (shownTurns.current === null) scrollPaneToEnd(endRef.current);
    else if (turns !== shownTurns.current) endRef.current?.scrollIntoView({ block: "nearest" });
    shownTurns.current = turns;
  }, [messages.length, pendingQuestion]);

  if (messages.length === 0 && pendingQuestion === null) return <EmptyConversation />;

  return (
    <div role="log" aria-label="Conversación" className="flex flex-col gap-5">
      {messages.map((message) =>
        message.role === "user" ? (
          <QuestionBubble key={message.id} content={message.content} />
        ) : (
          <AnswerBlock key={message.id} message={message} sourceTitles={sourceTitles} />
        ),
      )}
      {pendingQuestion !== null && (
        <>
          <QuestionBubble content={pendingQuestion} />
          <p className="flex items-center gap-2 text-sm text-muted">
            <StatusDot tone="pending" />
            Buscando en tus fuentes…
          </p>
        </>
      )}
      <div ref={endRef} />
    </div>
  );
}

/** Scrolls only the pane's own scroll area, never the page. */
function scrollPaneToEnd(end: HTMLElement | null) {
  const scrollArea = end?.closest<HTMLElement>("[data-conversation-scroll]");
  if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight;
}

function QuestionBubble({ content }: { content: string }) {
  return <p className="ml-auto max-w-md rounded-2xl bg-glass-edge px-4 py-3 text-base whitespace-pre-wrap break-words">{content}</p>;
}

function EmptyConversation() {
  return (
    <div className="my-auto py-10 text-center">
      <p className="text-lg font-medium tracking-tight">Pregunta lo que necesites repasar.</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">Cada respuesta sale solo de tus fuentes y cita la parte de donde viene.</p>
    </div>
  );
}
