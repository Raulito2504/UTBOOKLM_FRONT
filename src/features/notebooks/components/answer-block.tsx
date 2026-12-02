"use client";

import { useRef, useState } from "react";
import { citationsOf, citedNumbersIn, type Citation } from "@/src/features/notebooks/citations";
import type { ChatMessage } from "@/src/features/notebooks/types";
import { Glass } from "@/src/shared/ui/glass";
import { CheckCircleIcon } from "@/src/shared/ui/icons";
import { MarkdownAnswer } from "./markdown-answer";

interface AnswerBlockProps {
  message: ChatMessage;
  /** Titles of the notebook's current sources, by document id. */
  sourceTitles: ReadonlyMap<string, string>;
}

/**
 * One answer: the Markdown with its `[n]` chips, then the fragments it cites ("Fuentes citadas", with the green
 * check) or, when it cites none, every fragment it was given ("Fuentes consultadas", without green).
 */
export function AnswerBlock({ message, sourceTitles }: AnswerBlockProps) {
  const citations = citationsOf(message);
  const citedNumbers = citedNumbersIn(message.content, citations);
  const [openNumbers, setOpenNumbers] = useState<ReadonlySet<number>>(new Set());
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const summaryRefs = useRef(new Map<number, HTMLElement>());

  function showCitation(number: number) {
    setOpenNumbers((current) => new Set(current).add(number));
    setHighlighted(number);
    const summary = summaryRefs.current.get(number);
    summary?.focus({ preventScroll: true });
    summary?.scrollIntoView({ block: "nearest" });
  }

  function registerSummary(number: number, element: HTMLElement | null) {
    if (element) summaryRefs.current.set(number, element);
    else summaryRefs.current.delete(number);
  }

  function setOpen(number: number, isOpen: boolean) {
    setOpenNumbers((current) => {
      const next = new Set(current);
      if (isOpen) next.add(number);
      else next.delete(number);
      return next;
    });
  }

  return (
    <Glass layer="inner" shape="tile" className="p-5">
      <MarkdownAnswer content={message.content} citedNumbers={citedNumbers} onCite={showCitation} />
      {citations.length > 0 && (
        <CitationList
          citations={citedNumbers.length > 0 ? citations.filter((citation) => citedNumbers.includes(citation.number)) : citations}
          isCited={citedNumbers.length > 0}
          sourceTitles={sourceTitles}
          openNumbers={openNumbers}
          highlighted={highlighted}
          onToggle={setOpen}
          registerSummary={registerSummary}
        />
      )}
    </Glass>
  );
}

interface CitationListProps {
  citations: Citation[];
  /** The answer cited these fragments: they carry the green check. */
  isCited: boolean;
  sourceTitles: ReadonlyMap<string, string>;
  openNumbers: ReadonlySet<number>;
  highlighted: number | null;
  onToggle: (number: number, isOpen: boolean) => void;
  registerSummary: (number: number, element: HTMLElement | null) => void;
}

function CitationList({ citations, isCited, sourceTitles, openNumbers, highlighted, onToggle, registerSummary }: CitationListProps) {
  return (
    <div className="mt-5 border-t border-glass-edge pt-4">
      <h3 className="text-sm font-medium">{isCited ? "Fuentes citadas" : "Fuentes consultadas"}</h3>
      <ul className="mt-2 flex flex-col gap-1">
        {citations.map((citation) => (
          <li key={citation.number}>
            <details
              open={openNumbers.has(citation.number)}
              onToggle={(event) => onToggle(citation.number, event.currentTarget.open)}
              className={`rounded-xl transition-shadow duration-300 ${highlighted === citation.number ? "ring-1 ring-foreground" : ""}`}
            >
              <summary
                ref={(element) => registerSummary(citation.number, element)}
                className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors duration-300 hover:bg-glass-edge [&::-webkit-details-marker]:hidden"
              >
                <span className="font-data text-xs text-muted">[{citation.number}]</span>
                <span className="min-w-0 flex-1 truncate">{sourceTitles.get(citation.documentId) ?? "Documento quitado"}</span>
                {citation.pageNumber !== null && <span className="shrink-0 font-data text-xs text-muted">p. {citation.pageNumber}</span>}
                {isCited && <CheckCircleIcon aria-hidden={false} aria-label="Fuente verificada" role="img" className="size-4 shrink-0 text-accent" />}
              </summary>
              <p className="px-3 pt-1 pb-3 text-sm leading-relaxed text-muted">{citation.preview}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
