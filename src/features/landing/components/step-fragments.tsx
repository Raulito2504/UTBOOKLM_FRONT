import type { ReactNode } from "react";
import { Glass } from "@/src/shared/ui/glass";
import { CheckCircleIcon } from "@/src/shared/ui/icons";
import { consultedDocument, openedCitation, recentDocuments, retrievedFragments } from "../demo-content";

/*
 * Pieces of the real app shown beside each story step: what happens inside while the phone shows the
 * result. Same synthetic demo content as the phone.
 */

/** Step 1: the document picker of the RAG screen, with the consulted document selected. */
export function DocumentPickerFragment() {
  return (
    <Glass className="p-5">
      <FragmentLabel>Documentos de la consulta</FragmentLabel>
      <ul className="mt-4 flex flex-wrap gap-2">
        {recentDocuments.map((document) => (
          <DocumentChip key={document.title} title={document.title} isSelected={document === consultedDocument} />
        ))}
      </ul>
    </Glass>
  );
}

function DocumentChip({ title, isSelected }: { title: string; isSelected: boolean }) {
  const look = isSelected ? "bg-foreground text-on-solid" : "border border-glass-edge text-muted";
  return <li className={`rounded-full px-3.5 py-1.5 text-sm ${look}`}>{title}</li>;
}

/** Step 2: the search that finds the passages the answer will be written from. */
export function RetrievalFragment() {
  return (
    <Glass className="p-5">
      <FragmentLabel>
        {retrievedFragments.length} fragmentos encontrados en {consultedDocument.title}
      </FragmentLabel>
      <ul className="mt-4 flex flex-col gap-3">
        {retrievedFragments.map((fragment) => (
          <li key={fragment.page} className="flex gap-3 text-sm leading-relaxed">
            <span className="shrink-0 font-data text-xs leading-relaxed text-muted">pág. {fragment.page}</span>
            <span className="text-foreground/80">{fragment.excerpt}</span>
          </li>
        ))}
      </ul>
    </Glass>
  );
}

/** Step 3: one cited source opened, as the app lists them under "Fuentes citadas". */
export function CitedSourceFragment() {
  return (
    <Glass className="p-5">
      <div className="flex items-center gap-2">
        <CheckCircleIcon className="size-5 text-accent" />
        <FragmentLabel>
          [{openedCitation.number}] {openedCitation.document} · página {openedCitation.page}
        </FragmentLabel>
      </div>
      <blockquote className="mt-4 text-lg leading-snug">“{openedCitation.excerpt}”</blockquote>
    </Glass>
  );
}

function FragmentLabel({ children }: { children: ReactNode }) {
  return <p className="font-data text-xs text-muted">{children}</p>;
}
