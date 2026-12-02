import type { Link, Parent, Root, RootContent, Text } from "mdast";
import type { ChatMessage } from "./types";

/** One retrieved fragment the model saw, numbered as the prompt numbered it. */
export interface Citation {
  number: number;
  documentId: string;
  pageNumber: number | null;
  preview: string;
}

/** `[n]` in an answer: the model cites fragment n of the prompt. */
const CITATION_MARK = /\[(\d{1,3})\]/g;

/** The href a citation mark becomes in the Markdown tree, so the renderer can draw it as a chip. */
export const CITATION_HREF_PREFIX = "#cite-";

/**
 * The fragments stored with an answer (`sources.items`). The back stores them as free JSON, so each item is checked
 * here; answers saved before numbered citations have no `number` and take their position instead.
 */
export function citationsOf(message: ChatMessage): Citation[] {
  const items = message.sources?.items;
  if (!Array.isArray(items)) return [];
  return items.flatMap((item: unknown, index) => toCitation(item, index));
}

/** The valid numbers cited in an answer, each once, in ascending order. Unknown numbers are ignored. */
export function citedNumbersIn(content: string, citations: Citation[]): number[] {
  const known = new Set(citations.map((citation) => citation.number));
  const cited = [...content.matchAll(CITATION_MARK)].map((match) => Number(match[1])).filter((number) => known.has(number));
  return [...new Set(cited)].sort((a, b) => a - b);
}

/**
 * remark plugin: every `[n]` with a known n, in plain text only (never in code), becomes a link to
 * `#cite-n`. "[1][2]" stays text for the Markdown parser because no reference definition exists.
 */
export function remarkCitations({ known }: { known: ReadonlySet<number> }) {
  return (tree: Root) => {
    linkCitationsIn(tree, known);
  };
}

function linkCitationsIn(parent: Parent, known: ReadonlySet<number>) {
  parent.children = parent.children.flatMap((child): RootContent[] => {
    if (child.type === "text") return splitCitations(child, known);
    if ("children" in child && child.type !== "link" && child.type !== "linkReference") linkCitationsIn(child, known);
    return [child];
  });
}

function splitCitations(text: Text, known: ReadonlySet<number>): RootContent[] {
  const parts: RootContent[] = [];
  let consumed = 0;

  for (const match of text.value.matchAll(CITATION_MARK)) {
    const number = Number(match[1]);
    if (!known.has(number)) continue;
    if (match.index > consumed) parts.push({ type: "text", value: text.value.slice(consumed, match.index) });
    parts.push(citationLink(number));
    consumed = match.index + match[0].length;
  }

  if (parts.length === 0) return [text];
  if (consumed < text.value.length) parts.push({ type: "text", value: text.value.slice(consumed) });
  return parts;
}

function citationLink(number: number): Link {
  return { type: "link", url: `${CITATION_HREF_PREFIX}${number}`, children: [{ type: "text", value: String(number) }] };
}

function toCitation(item: unknown, index: number): Citation[] {
  if (!isRecord(item) || typeof item.document_id !== "string") return [];
  return [
    {
      number: typeof item.number === "number" ? item.number : index + 1,
      documentId: item.document_id,
      pageNumber: typeof item.page_number === "number" ? item.page_number : null,
      preview: typeof item.preview === "string" ? item.preview : "",
    },
  ];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
