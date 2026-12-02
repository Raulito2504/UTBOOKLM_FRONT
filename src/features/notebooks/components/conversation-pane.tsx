"use client";

import type { NotebookConversation } from "@/src/features/notebooks/hooks/use-notebook-conversation";
import { noReadySourceReason } from "@/src/features/notebooks/sources";
import type { ChatNotebook, NotebookDocument } from "@/src/features/notebooks/types";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Composer } from "./composer";
import { MessageList } from "./message-list";
import { NotebookHeader } from "./notebook-header";

/** About 75 characters of body text: wide answers stay readable however wide the pane gets. */
const READING_COLUMN = "mx-auto w-full max-w-3xl";

interface ConversationPaneProps {
  notebook: ChatNotebook;
  onNotebookChange: (notebook: ChatNotebook) => void;
  conversation: NotebookConversation;
  sources: NotebookDocument[];
  areSourcesLoaded: boolean;
}

/**
 * The notebook's head, its conversation (scrolling on its own from `lg`), and the question field at the foot. The pane
 * grows with the window, so its content sits in one centered reading column; the scroll area stays pane-wide so its
 * scrollbar keeps to the pane's edge.
 */
export function ConversationPane({ notebook, onNotebookChange, conversation, sources, areSourcesLoaded }: ConversationPaneProps) {
  const sourceTitles = new Map(sources.map((source) => [source.id, source.title]));

  return (
    <div className="flex flex-1 flex-col lg:min-h-0">
      <div className="px-6 pt-6">
        <div className={READING_COLUMN}>
          <NotebookHeader notebook={notebook} onNotebookChange={onNotebookChange} lastAnswerSeconds={conversation.lastAnswerSeconds} />
        </div>
      </div>
      {/* Keeps the outline h1 (notebook) > h2 > h3 ("Fuentes citadas") for screen-reader navigation. */}
      <h2 className="sr-only">Conversación</h2>
      <div data-conversation-scroll className="flex flex-1 flex-col px-6 py-6 lg:min-h-0 lg:overflow-y-auto">
        <div className={`${READING_COLUMN} flex flex-1 flex-col`}>
          {conversation.phase === "loading" && (
            <p role="status" className="text-sm text-muted">
              Cargando la conversación…
            </p>
          )}
          {conversation.phase === "failed" && <FormAlert>No se pudo cargar la conversación. Recarga la página.</FormAlert>}
          {conversation.phase === "ready" && (
            <MessageList messages={conversation.messages} pendingQuestion={conversation.pendingQuestion} sourceTitles={sourceTitles} />
          )}
        </div>
      </div>
      <div className="px-6 pb-6">
        <div className={`${READING_COLUMN} flex flex-col gap-3`}>
          {conversation.sendError && <FormAlert>{conversation.sendError}</FormAlert>}
          <Composer
            sourceCount={sources.length}
            blockedReason={areSourcesLoaded ? noReadySourceReason(sources) : "Cargando tus fuentes…"}
            isSending={conversation.pendingQuestion !== null}
            onSend={conversation.send}
          />
        </div>
      </div>
    </div>
  );
}
