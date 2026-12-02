import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import { countOf } from "@/src/shared/utils/plural";
import type { StreakSummary } from "@/src/features/streaks/types";
import type { LibrarySummary, PracticeSummary, StudyDay } from "@/src/features/dashboard/types";
import { CardFacts, CardHint } from "./dashboard-cards";
import { DashboardSection } from "./dashboard-section";

/** A card's statement and its foot line: a fact (mono) once there is data, a hint (prose) before. */
interface CardState {
  title: string;
  facts?: string;
  hint?: string;
}

const STUDY_CARDS = 4;

interface StudyStateSectionProps {
  streak: StreakSummary;
  week: StudyDay[];
  library: LibrarySummary;
  practice: PracticeSummary;
}

/** Where the student's study stands: streak, library, flashcards and practice exams, each a card to open. */
export function StudyStateSection({ streak, week, library, practice }: StudyStateSectionProps) {
  return (
    <DashboardSection id="study-state" title="Tu estudio" cardCount={STUDY_CARDS}>
      <StreakCard streak={streak} week={week} />
      <LibraryCard library={library} />
      <StateCard href="/flashcards" {...flashcardsState(practice)} />
      <StateCard href="/flashcards" {...examsState(practice)} />
    </DashboardSection>
  );
}

function StreakCard({ streak, week }: { streak: StreakSummary; week: StudyDay[] }) {
  const title = streak.current_streak > 0 ? `${countOf(streak.current_streak, "día", "días")} de racha` : "Hoy puedes empezar tu racha";

  return (
    <li className="flex">
      <GlassCardLink href="/streaks" className="w-full">
        <p className="text-lg font-medium tracking-tight">{title}</p>
        <WeekRow week={week} />
        {streak.longest_streak === 0 ? (
          <CardHint>Cualquier actividad cuenta</CardHint>
        ) : (
          <CardFacts>
            Mejor: {countOf(streak.longest_streak, "día", "días")} · {countOf(streak.total_active_days, "día activo", "días activos")}
          </CardFacts>
        )}
      </GlassCardLink>
    </li>
  );
}

/** This week's seven days: a filled dot for a day with study, a foreground ring for today. */
function WeekRow({ week }: { week: StudyDay[] }) {
  const studiedCount = week.filter((day) => day.isStudied).length;

  return (
    <ol aria-label={`Esta semana: ${countOf(studiedCount, "día", "días")} con estudio`} className="mt-5 grid grid-cols-7 gap-1.5">
      {week.map((day) => (
        <li key={day.date} aria-hidden="true" className="flex flex-col items-center gap-1.5">
          <span
            className={`flex aspect-square w-full items-center justify-center rounded-full border ${day.isToday ? "border-foreground" : "border-glass-edge"}`}
          >
            {day.isStudied && <span className="size-3/5 rounded-full bg-foreground" />}
          </span>
          <span className={`font-data text-2xs ${day.isToday ? "text-foreground" : "text-muted"}`}>{day.weekday}</span>
        </li>
      ))}
    </ol>
  );
}

function LibraryCard({ library }: { library: LibrarySummary }) {
  return (
    <li className="flex">
      <GlassCardLink href="/documents" className="w-full">
        {library.total === 0 ? (
          <>
            <p className="text-lg font-medium tracking-tight">Tu biblioteca está vacía</p>
            <CardHint>Sube PDF o PPTX</CardHint>
          </>
        ) : (
          <>
            <p className="text-lg font-medium tracking-tight">{countOf(library.total, "documento", "documentos")} en tu biblioteca</p>
            <ul className="mt-auto flex flex-col gap-2 pt-6 font-data text-xs text-muted">
              {library.ready > 0 && <LibraryStatus count={library.ready} label={library.ready === 1 ? "indexado" : "indexados"} />}
              {library.processing > 0 && <LibraryStatus count={library.processing} label="procesando" isPending />}
              {library.failed > 0 && <LibraryStatus count={library.failed} label="con error" isFailure />}
            </ul>
          </>
        )}
      </GlassCardLink>
    </li>
  );
}

interface LibraryStatusProps {
  count: number;
  label: string;
  isPending?: boolean;
  /** Red only when something actually failed (the Red Means Failed Rule). */
  isFailure?: boolean;
}

/** One non-zero status line of the library (zero lines are left out). */
function LibraryStatus({ count, label, isPending = false, isFailure = false }: LibraryStatusProps) {
  const dotColor = isFailure ? "bg-error" : "bg-foreground";
  const pulse = isPending ? "motion-safe:animate-pulse" : "";

  return (
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dotColor} ${pulse}`} />
      {count} {label}
    </li>
  );
}

function StateCard({ href, title, facts, hint }: CardState & { href: string }) {
  return (
    <li className="flex">
      <GlassCardLink href={href} className="w-full">
        <p className="text-lg font-medium tracking-tight">{title}</p>
        {facts ? <CardFacts>{facts}</CardFacts> : <CardHint>{hint}</CardHint>}
      </GlassCardLink>
    </li>
  );
}

function flashcardsState(practice: PracticeSummary): CardState {
  if (practice.decks === 0) return { title: "Aún no tienes flashcards", hint: "Genera un mazo de tus documentos" };
  return {
    title: `${countOf(practice.decks, "mazo", "mazos")} de flashcards`,
    facts: `${countOf(practice.cards, "tarjeta", "tarjetas")} · ${practice.reviewed} repasadas`,
  };
}

function examsState(practice: PracticeSummary): CardState {
  if (practice.exams === 0) return { title: "Aún no tienes exámenes de práctica", hint: "Genera uno de tus documentos" };
  const title = countOf(practice.exams, "examen de práctica", "exámenes de práctica");
  if (practice.average_score === null || practice.attempts === 0) return { title, hint: "Aún no respondes ninguno" };
  return { title, facts: `${countOf(practice.attempts, "intento", "intentos")} · promedio ${Math.round(practice.average_score)}%` };
}
