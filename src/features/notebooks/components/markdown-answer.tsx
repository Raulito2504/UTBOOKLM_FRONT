import { useMemo } from "react";
import Markdown, { type Components, type Options } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CITATION_HREF_PREFIX, remarkCitations } from "@/src/features/notebooks/citations";

interface MarkdownAnswerProps {
  content: string;
  /** Fragment numbers that exist for this answer: only these `[n]` become chips. */
  citedNumbers?: readonly number[];
  onCite?: (number: number) => void;
}

const NO_CITATIONS: readonly number[] = [];

/**
 * Renders AI text written in Markdown (CommonMark + GFM), in the glass world. Raw HTML is never rendered and unsafe
 * URLs are dropped (react-markdown's defaults). Each valid `[n]` becomes a chip that points at its source.
 */
export function MarkdownAnswer({ content, citedNumbers = NO_CITATIONS, onCite }: Readonly<MarkdownAnswerProps>) {
  const remarkPlugins = useMemo<Options["remarkPlugins"]>(() => [remarkGfm, [remarkCitations, { known: new Set(citedNumbers) }]], [citedNumbers]);
  const components = useMemo(() => answerElements(onCite), [onCite]);

  return (
    <div className="space-y-3 text-base leading-relaxed text-foreground">
      <Markdown remarkPlugins={remarkPlugins} components={components}>
        {content}
      </Markdown>
    </div>
  );
}

function answerElements(onCite: MarkdownAnswerProps["onCite"]): Components {
  return {
    h1: ({ children }) => <h3 className="text-lg font-medium tracking-tight">{children}</h3>,
    h2: ({ children }) => <h3 className="text-lg font-medium tracking-tight">{children}</h3>,
    h3: ({ children }) => <h4 className="text-base font-medium">{children}</h4>,
    ul: ({ children }) => <ul className="list-disc space-y-1 pl-5 marker:text-muted">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal space-y-1 pl-5 marker:text-muted">{children}</ol>,
    a: ({ href, children }) => {
      if (href?.startsWith(CITATION_HREF_PREFIX)) {
        const number = Number(href.slice(CITATION_HREF_PREFIX.length));
        return <CitationChip number={number} onCite={onCite} />;
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2 hover:text-muted">
          {children}
        </a>
      );
    },
    blockquote: ({ children }) => <blockquote className="rounded-2xl border border-glass-edge px-4 py-3 text-muted">{children}</blockquote>,
    pre: ({ children }) => <pre className="overflow-x-auto rounded-2xl border border-glass-edge bg-background/50 p-4 text-sm">{children}</pre>,
    code: ({ children }) => <code className="rounded-md bg-glass-edge px-1 py-0.5 font-data text-sm [pre_&]:bg-transparent [pre_&]:p-0">{children}</code>,
    table: ({ children }) => (
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => <th className="border-b border-glass-edge px-3 py-2 font-medium">{children}</th>,
    td: ({ children }) => <td className="border-b border-glass-edge px-3 py-2">{children}</td>,
  };
}

/** `[n]` as a small outline chip: it shows the cited source below the answer. Never green: green marks the source. */
function CitationChip({ number, onCite }: { number: number; onCite: MarkdownAnswerProps["onCite"] }) {
  return (
    <button
      type="button"
      onClick={() => onCite?.(number)}
      aria-label={`Ver fuente ${number}`}
      className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-glass-edge px-1 align-text-top font-data text-2xs text-muted transition-colors duration-300 hover:border-foreground/60 hover:text-foreground"
    >
      {number}
    </button>
  );
}
