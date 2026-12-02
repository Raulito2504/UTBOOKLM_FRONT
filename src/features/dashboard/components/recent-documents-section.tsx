import { FileTypeTag } from "@/src/shared/ui/file-type-tag";
import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import { countOf } from "@/src/shared/utils/plural";
import type { DocumentStatus } from "@/src/features/documents/types";
import type { RecentDocument } from "@/src/features/dashboard/types";
import { formatShortDate } from "@/src/features/dashboard/format-date";
import { RESUME_LIMIT } from "@/src/features/dashboard/resume-limit";
import { CardFacts, CreateCard } from "./dashboard-cards";
import { DashboardSection } from "./dashboard-section";

const statusLabels: Record<DocumentStatus, string> = {
  ready: "Indexado",
  processing: "Procesando",
  error: "Error",
};

/** The latest documents of the organization's library, each a card to the library, and "Subir documento". */
export function RecentDocumentsSection({ documents }: { documents: RecentDocument[] }) {
  const hasRoom = documents.length < RESUME_LIMIT;

  return (
    <DashboardSection id="recent-documents" title="Documentos recientes" seeAllHref="/documents" cardCount={documents.length + (hasRoom ? 1 : 0)}>
      {documents.map((document) => (
        <DocumentCard key={document.id} document={document} />
      ))}
      {hasRoom && <CreateCard href="/documents" title="Subir documento" hint="PDF o PPTX. Cuando termine de indexarse, ya puedes preguntarle." itemsBefore={documents.length} />}
    </DashboardSection>
  );
}

function DocumentCard({ document }: { document: RecentDocument }) {
  const pages = document.page_count ? `${countOf(document.page_count, "página", "páginas")} · ` : "";

  return (
    <li className="flex">
      <GlassCardLink href="/documents" className="w-full">
        <div className="flex items-center justify-between gap-3">
          <FileTypeTag type={document.file_type} />
          <DocumentStatusLabel status={document.status} />
        </div>
        <p className="mt-5 line-clamp-2 text-lg font-medium leading-snug tracking-tight">{document.title}</p>
        <CardFacts>
          {pages}
          {formatShortDate(document.created_at)}
        </CardFacts>
      </GlassCardLink>
    </li>
  );
}

function DocumentStatusLabel({ status }: { status: DocumentStatus }) {
  const dotColor = status === "error" ? "bg-error" : "bg-foreground";
  const pulse = status === "processing" ? "motion-safe:animate-pulse" : "";

  return (
    <span className="flex items-center gap-1.5 font-data text-xs text-muted">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dotColor} ${pulse}`} />
      {statusLabels[status]}
    </span>
  );
}
