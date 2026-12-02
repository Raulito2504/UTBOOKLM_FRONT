import { FileTypeTag } from "@/src/shared/ui/file-type-tag";
import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import type { ChatSource, ResumableChat } from "@/src/features/dashboard/types";
import { formatWhen } from "@/src/features/dashboard/format-date";
import { RESUMABLE_CHATS_LIMIT } from "@/src/features/dashboard/resumable-chats";
import { DashboardSection } from "./dashboard-section";
import { CardFacts, CreateCard } from "./dashboard-cards";

/** How many source names a chat card lists before summing up the rest. */
const NAMED_SOURCES = 2;

/**
 * The dashboard's lead section: the conversations to resume, newest first, each naming the documents it asks
 * about, and a "Hacer una pregunta" card while the grid has a free slot. Each card links to its chat; the RAG
 * screen reads `?chat=` once it is redesigned (until then it opens on its history).
 */
export function ContinueSection({ chats }: { chats: ResumableChat[] }) {
  const hasRoom = chats.length < RESUMABLE_CHATS_LIMIT;

  return (
    <DashboardSection id="continue" title="Continúa donde te quedaste" seeAllHref="/rag" cardCount={chats.length + (hasRoom ? 1 : 0)}>
      {chats.map((chat) => (
        <ChatCard key={chat.id} chat={chat} />
      ))}
      {hasRoom && <CreateCard href="/rag" title="Hacer una pregunta" hint="Elige tus documentos; cada respuesta cita su fuente." itemsBefore={chats.length} />}
    </DashboardSection>
  );
}

function ChatCard({ chat }: { chat: ResumableChat }) {
  return (
    <li className="flex">
      <GlassCardLink href={`/rag?chat=${chat.id}`} className="w-full">
        <p className="line-clamp-3 text-lg font-medium leading-snug tracking-tight">{chat.title}</p>
        {chat.sources.length > 0 && <ChatSources sources={chat.sources} />}
        <CardFacts>{formatWhen(chat.updated_at)}</CardFacts>
      </GlassCardLink>
    </li>
  );
}

/** The chat's documents: the first two by name, the rest as a count. */
function ChatSources({ sources }: { sources: ChatSource[] }) {
  const named = sources.slice(0, NAMED_SOURCES);
  const unnamedCount = sources.length - named.length;

  return (
    <ul aria-label="Fuentes" className="mt-5 space-y-2">
      {named.map((source) => (
        <li key={source.id} className="flex min-w-0 items-center gap-2 text-sm text-muted">
          <FileTypeTag type={source.file_type} />
          <span className="truncate">{source.title}</span>
        </li>
      ))}
      {unnamedCount > 0 && <li className="font-data text-xs text-muted">+{unnamedCount} más</li>}
    </ul>
  );
}
