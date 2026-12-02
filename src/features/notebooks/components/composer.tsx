"use client";

import { useState, type KeyboardEvent, type SubmitEvent } from "react";
import { ArrowUpIcon } from "@/src/shared/ui/icons";
import { countOf } from "@/src/shared/utils/plural";

/** The back's limit for one question. */
const QUESTION_MAX_LENGTH = 4000;

interface ComposerProps {
  sourceCount: number;
  /** Why the student cannot ask yet; `null` when they can. */
  blockedReason: string | null;
  isSending: boolean;
  /** Resolves `false` when the question was not answered: it goes back into the field. */
  onSend: (question: string) => Promise<boolean>;
}

/** The question field: Enter sends, Shift+Enter adds a line. It grows with the text up to a few lines. */
export function Composer({ sourceCount, blockedReason, isSending, onSend }: ComposerProps) {
  const [draft, setDraft] = useState("");
  const isBlocked = blockedReason !== null;
  const canSend = !isBlocked && !isSending && draft.trim().length > 0;

  async function sendDraft() {
    const question = draft.trim();
    if (!canSend) return;
    setDraft("");
    const wasAnswered = await onSend(question);
    if (!wasAnswered) setDraft(question);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendDraft();
  }

  /** Enter while an IME is composing a character confirms the character, not the question. */
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    void sendDraft();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field-frame flex items-end gap-3 rounded-glass border border-glass-edge bg-background/50 py-2 pl-5 pr-2 transition-colors duration-300 focus-within:border-foreground/60 hover:border-foreground/30">
        <textarea
          aria-label="Tu pregunta"
          aria-describedby={isBlocked ? "composer-blocked-reason" : undefined}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={handleKeyDown}
          disabled={isBlocked}
          maxLength={QUESTION_MAX_LENGTH}
          rows={1}
          placeholder="Pregunta sobre tus fuentes"
          className="max-h-40 min-h-10 flex-1 resize-none self-center bg-transparent py-2 text-base text-foreground field-sizing-content placeholder:text-muted disabled:cursor-not-allowed"
        />
        <span className="mb-3 hidden shrink-0 font-data text-xs text-muted sm:block">{countOf(sourceCount, "fuente", "fuentes")}</span>
        <button
          type="submit"
          disabled={!canSend}
          aria-label={isSending ? "Enviando" : "Enviar pregunta"}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-on-solid transition-colors duration-300 hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ArrowUpIcon className="size-5" />
        </button>
      </div>
      {isBlocked && (
        <p id="composer-blocked-reason" className="mt-2 px-5 text-sm text-muted">
          {blockedReason}
        </p>
      )}
    </form>
  );
}
