"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useNotebookConversation } from "@/src/features/notebooks/hooks/use-notebook-conversation";
import { useNotebookSources } from "@/src/features/notebooks/hooks/use-notebook-sources";
import { useNotebookStudio } from "@/src/features/notebooks/hooks/use-notebook-studio";
import { noReadySourceReason } from "@/src/features/notebooks/sources";
import type { ChatNotebook } from "@/src/features/notebooks/types";
import { Glass } from "@/src/shared/ui/glass";
import { SectionGlow } from "@/src/shared/ui/section-glow";
import { ConversationPane } from "./conversation-pane";
import { SourcesPane } from "./sources-pane";
import { StudioPane } from "./studio-pane";

type PaneId = "sources" | "conversation" | "studio";

const PANES: { id: PaneId; label: string }[] = [
  { id: "sources", label: "Fuentes" },
  { id: "conversation", label: "Conversación" },
  { id: "studio", label: "Studio" },
];

/** Studio's "Resumen" is a notebook message, so the summary lands in the conversation with its citations. */
const SUMMARY_REQUEST = "Resume mis fuentes de forma clara y estructurada, citando cada idea.";

interface NotebookWorkspaceProps {
  notebook: ChatNotebook;
  onNotebookChange: (notebook: ChatNotebook) => void;
}

/**
 * A notebook's three panes. From `lg` they share one row that fills the viewport (Fuentes | Conversación |
 * Studio, 1:2:1), each scrolling on its own; below `lg` a segmented control shows one at a time, the
 * conversation first. The panes share the notebook's state: the sources (titles for citations, readiness to ask or
 * generate) and the conversation (Studio's summary is a message in it).
 */
export function NotebookWorkspace({ notebook, onNotebookChange }: NotebookWorkspaceProps) {
  const [activePane, setActivePane] = useState<PaneId>("conversation");
  const sources = useNotebookSources({ notebook, onNotebookChange });
  const conversation = useNotebookConversation(notebook.id);
  const readySourceIds = sources.sources.filter((source) => source.status === "ready").map((source) => source.id);
  const studio = useNotebookStudio(notebook.id, readySourceIds);
  const studioBlockedReason = sources.phase === "ready" ? noReadySourceReason(sources.sources) : "Cargando tus fuentes…";

  function summarize() {
    setActivePane("conversation");
    void conversation.send(SUMMARY_REQUEST);
  }

  return (
    <div className="relative">
      <SectionGlow shape="band" className="inset-x-0" />
      <PaneTabs activePane={activePane} onSelect={setActivePane} />
      <div className="mt-4 grid gap-4 lg:mt-0 lg:h-workspace lg:grid-cols-4">
        <Pane id="sources" isActive={activePane === "sources"}>
          <SourcesPane sources={sources} />
        </Pane>
        <Pane id="conversation" isActive={activePane === "conversation"} isBare className="lg:col-span-2">
          <ConversationPane
            notebook={notebook}
            onNotebookChange={onNotebookChange}
            conversation={conversation}
            sources={sources.sources}
            areSourcesLoaded={sources.phase === "ready"}
          />
        </Pane>
        <Pane id="studio" isActive={activePane === "studio"}>
          <StudioPane
            studio={studio}
            blockedReason={studioBlockedReason}
            isSummarizing={conversation.pendingQuestion === SUMMARY_REQUEST}
            isConversationBusy={conversation.pendingQuestion !== null}
            onSummarize={summarize}
          />
        </Pane>
      </div>
    </div>
  );
}

/** Below `lg` only: one tab per pane; arrows move between tabs and select them (WAI-ARIA tabs pattern). */
function PaneTabs({ activePane, onSelect }: { activePane: PaneId; onSelect: (pane: PaneId) => void }) {
  const tabRefs = useRef<Partial<Record<PaneId, HTMLButtonElement | null>>>({});

  function selectByArrow(event: KeyboardEvent<HTMLDivElement>) {
    const step = arrowStep(event.key);
    if (step === 0) return;
    event.preventDefault();
    const next = neighbourPane(activePane, step);
    onSelect(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <Glass shape="pill" className="grid grid-cols-3 gap-1 p-1 lg:hidden">
      <div role="tablist" aria-label="Paneles del cuaderno" className="contents" onKeyDown={selectByArrow}>
        {PANES.map((pane) => (
          <button
            key={pane.id}
            ref={(element) => {
              tabRefs.current[pane.id] = element;
            }}
            type="button"
            role="tab"
            id={tabId(pane.id)}
            aria-selected={pane.id === activePane}
            aria-controls={paneId(pane.id)}
            tabIndex={pane.id === activePane ? 0 : -1}
            onClick={() => onSelect(pane.id)}
            className="h-10 rounded-full text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground aria-selected:bg-glass-edge aria-selected:text-foreground"
          >
            {pane.label}
          </button>
        ))}
      </div>
    </Glass>
  );
}

interface PaneProps {
  id: PaneId;
  isActive: boolean;
  /** The pane lays out its own padding and scrolling (the conversation scrolls between its head and its field). */
  isBare?: boolean;
  className?: string;
  children: ReactNode;
}

function Pane({ id, isActive, isBare = false, className = "", children }: PaneProps) {
  const layout = isBare ? "" : "overflow-y-auto p-6";
  return (
    <Glass
      as="section"
      id={paneId(id)}
      role="tabpanel"
      aria-labelledby={tabId(id)}
      className={`min-h-96 flex-col lg:flex lg:min-h-0 ${layout} ${isActive ? "flex" : "hidden"} ${className}`}
    >
      {children}
    </Glass>
  );
}

function arrowStep(key: string): number {
  if (key === "ArrowRight") return 1;
  if (key === "ArrowLeft") return -1;
  return 0;
}

/** The pane before or after `current`, wrapping around at both ends. */
function neighbourPane(current: PaneId, step: number): PaneId {
  const index = PANES.findIndex((pane) => pane.id === current);
  return PANES[(index + step + PANES.length) % PANES.length].id;
}

function tabId(pane: PaneId): string {
  return `notebook-tab-${pane}`;
}

function paneId(pane: PaneId): string {
  return `notebook-pane-${pane}`;
}
