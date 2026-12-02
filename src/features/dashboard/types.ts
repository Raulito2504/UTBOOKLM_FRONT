import type { StreakSummary } from "@/src/features/streaks/types";
import type { UserProfile } from "./user-profile";

/** One study activity as the back records it (`GET /dashboard/activity`), newest first. */
export interface ActivityRecord {
  id: string;
  activity_type: string;
  activity_date: string;
  metadata_json: Record<string, unknown> | null;
}

/** A line of the recent-activity list: repeated activities of one kind on one day are summed up. */
export interface RecentActivity {
  id: string;
  title: string;
  /** A fact about a single activity (cards generated, sources cited, score); none for a group. */
  detail: string | null;
  href: string;
  timestamp: string;
}

/** One day of the current week, oldest first, today last. */
export interface StudyDay {
  date: string;
  weekday: string;
  isStudied: boolean;
  isToday: boolean;
}

/** The organization's library as `GET /dashboard/metrics` counts it. */
export interface LibrarySummary {
  total: number;
  ready: number;
  processing: number;
  failed: number;
}

/** Flashcards and practice exams as `GET /dashboard/metrics` counts them. */
export interface PracticeSummary {
  decks: number;
  cards: number;
  reviewed: number;
  exams: number;
  attempts: number;
  /** 0-100; null until the student submits an attempt. */
  average_score: number | null;
}

/** A library document as a chat card names it among its sources. */
export interface ChatSource {
  id: string;
  title: string;
  file_type: string;
}

/** A conversation to resume, with the documents it asks about (those still in the library). */
export interface ResumableChat {
  id: string;
  title: string;
  updated_at: string;
  sources: ChatSource[];
}

export interface DashboardData {
  user: UserProfile;
  streak: StreakSummary;
  week: StudyDay[];
  library: LibrarySummary;
  practice: PracticeSummary;
  recent_chats: ResumableChat[];
  recent_activity: RecentActivity[];
}
