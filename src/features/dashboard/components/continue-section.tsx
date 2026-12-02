import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import { countOf } from "@/src/shared/utils/plural";
import type { ChatSummary } from "@/src/features/rag/types";
import { formatWhen } from "@/src/features/dashboard/format-date";
import { RESUME_LIMIT } from "@/src/features/dashboard/resume-limit";
import { DashboardSection } from "./dashboard-section";
import { CardFacts, CreateCard } from "./dashboard-cards";

/**
 * The conversations to resume, newest first, and a "Hacer una pregunta" card while the row has room. Each card
 * links to its chat; the RAG screen reads `?chat=` once it is redesigned (until then it opens on its history).
 */
export function ContinueSection({ chats }: { chats: ChatSummary[] }) {
  const hasRoom = chats.length < RESUME_LIMIT;

  return (
    <DashboardSection id="continue" title="Continúa donde te quedaste" seeAllHref="/rag" cardCount={chats.length + (hasRoom ? 1 : 0)}>
      {chats.map((chat) => (
        <ChatCard key={chat.id} chat={chat} />
      ))}
      {hasRoom && <CreateCard href="/rag" title="Hacer una pregunta" hint="Elige tus documentos; cada respuesta cita su fuente." itemsBefore={chats.length} />}
    </DashboardSection>
  );
}

function ChatCard({ chat }: { chat: ChatSummary }) {
  return (
    <li className="flex">
      <GlassCardLink href={`/rag?chat=${chat.id}`} className="w-full">
        <p className="line-clamp-3 text-lg font-medium leading-snug tracking-tight">{chat.title}</p>
        <CardFacts>
          {countOf(chat.document_count, "documento", "documentos")} · {formatWhen(chat.updated_at)}
        </CardFacts>
      </GlassCardLink>
    </li>
  );
}
