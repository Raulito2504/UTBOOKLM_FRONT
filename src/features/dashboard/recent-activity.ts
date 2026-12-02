import { countOf } from "@/src/shared/utils/plural";
import type { ActivityRecord, RecentActivity } from "./types";

/** How many lines the dashboard shows: the list must not grow with every flashcard reviewed. */
export const RECENT_ACTIVITY_LIMIT = 6;

/**
 * Turns the back's activity records (newest first) into the dashboard's recent-activity lines: repeated
 * activities of one kind on one day become one line ("Repasaste 20 flashcards"), and only the latest lines
 * are kept.
 */
export function summarizeRecentActivity(records: ActivityRecord[], limit = RECENT_ACTIVITY_LIMIT): RecentActivity[] {
  return groupRepeatedActivity(records).slice(0, limit).map(describeGroup);
}

interface ActivityGroup {
  latest: ActivityRecord;
  count: number;
}

function groupRepeatedActivity(records: ActivityRecord[]): ActivityGroup[] {
  const groups: ActivityGroup[] = [];
  for (const record of records) {
    const previous = groups.at(-1);
    if (previous && isSameKindSameDay(previous.latest, record)) previous.count += 1;
    else groups.push({ latest: record, count: 1 });
  }
  return groups;
}

function isSameKindSameDay(a: ActivityRecord, b: ActivityRecord): boolean {
  return a.activity_type === b.activity_type && a.activity_date.slice(0, 10) === b.activity_date.slice(0, 10);
}

function describeGroup({ latest, count }: ActivityGroup): RecentActivity {
  const wording = ACTIVITY_WORDING[latest.activity_type] ?? UNKNOWN_ACTIVITY;
  const what = count === 1 ? wording.one : `${count} ${wording.many}`;
  const metadata = latest.metadata_json ?? {};
  return {
    id: latest.id,
    title: `${wording.verb} ${what}`,
    detail: count === 1 ? (wording.detail?.(metadata) ?? null) : null,
    href: wording.href(metadata),
    timestamp: latest.activity_date,
  };
}

interface ActivityWording {
  verb: string;
  one: string;
  many: string;
  detail?: (metadata: Record<string, unknown>) => string | null;
  /** The screen where the student continues this activity. */
  href: (metadata: Record<string, unknown>) => string;
}

/** Activity types recorded by the back (`dashboard_service.record_activity` calls). */
const ACTIVITY_WORDING: Record<string, ActivityWording> = {
  chat_created: { verb: "Abriste", one: "una conversación", many: "conversaciones", detail: (m) => countFrom(m.document_ids, "documento", "documentos"), href: chatHref },
  rag_message_sent: { verb: "Hiciste", one: "una pregunta", many: "preguntas", detail: (m) => countFrom(m.source_count, "fuente", "fuentes"), href: chatHref },
  flashcard_deck_generated: { verb: "Generaste", one: "un mazo de flashcards", many: "mazos de flashcards", detail: (m) => countFrom(m.card_count, "tarjeta", "tarjetas"), href: practiceHref },
  flashcard_review: { verb: "Repasaste", one: "una flashcard", many: "flashcards", href: practiceHref },
  quiz_generated: { verb: "Generaste", one: "un examen de práctica", many: "exámenes de práctica", detail: (m) => countFrom(m.question_count, "pregunta", "preguntas"), href: practiceHref },
  quiz_attempt_submitted: { verb: "Respondiste", one: "un examen de práctica", many: "exámenes de práctica", detail: (m) => scoreOf(m.score), href: practiceHref },
};

const UNKNOWN_ACTIVITY: ActivityWording = { verb: "Registraste", one: "una actividad", many: "actividades", href: () => "/streaks" };

/** The conversation itself when the record names it (`chat_id`), the chat screen otherwise. */
function chatHref(metadata: Record<string, unknown>): string {
  return typeof metadata.chat_id === "string" ? `/rag?chat=${metadata.chat_id}` : "/rag";
}

function practiceHref(): string {
  return "/flashcards";
}

/** "3 documentos" from a count or a list; null when the metadata does not carry it. */
function countFrom(value: unknown, singular: string, plural: string): string | null {
  const count = Array.isArray(value) ? value.length : value;
  return typeof count === "number" ? countOf(count, singular, plural) : null;
}

function scoreOf(value: unknown): string | null {
  return typeof value === "number" ? `${Math.round(value)}%` : null;
}
