import { apiClient } from "@/src/shared/api/client";
import { USE_MOCK_DATA } from "@/src/shared/api/config";
import { delay } from "@/src/shared/utils/delay";
import { listDocuments } from "@/src/features/documents/api/service";
import { listChats } from "@/src/features/rag/api/service";
import { summarizeRecentActivity } from "@/src/features/dashboard/recent-activity";
import { studyWeek } from "@/src/features/dashboard/study-week";
import { toResumableChats } from "@/src/features/dashboard/resumable-chats";
import type { ActivityRecord, DashboardData } from "@/src/features/dashboard/types";
import type { UserProfile } from "@/src/features/dashboard/user-profile";
import { mockDashboardData } from "./mock";

interface ApiUser {
  id: string;
  organization_id: string;
  email: string;
  name: string;
  role: UserProfile["role"];
}

interface DashboardMetrics {
  documents: { total: number; ready: number; processing: number; failed: number };
  flashcards: { decks: number; cards: number; reviewed: number };
  quizzes: { total: number; attempts: number; average_score: number | null };
  activity: { current_streak: number; longest_streak: number; total_active_days: number };
}

/**
 * The largest page `GET /docs/` serves: the chat cards name their sources from it. A library past this size
 * shows fewer names, never wrong ones.
 */
const LIBRARY_PAGE_MAX = 100;

export async function getDashboardData(): Promise<DashboardData> {
  if (USE_MOCK_DATA) {
    await delay(300);
    return mockDashboardData;
  }

  const [user, metrics, activity, chats, library] = await Promise.all([
    apiClient<ApiUser>("/users/me"),
    apiClient<DashboardMetrics>("/dashboard/metrics"),
    apiClient<ActivityRecord[]>("/dashboard/activity?limit=100&offset=0"),
    listChats(),
    listDocuments(1, LIBRARY_PAGE_MAX),
  ]);

  return {
    user: { id: user.id, email: user.email, name: user.name, avatar_url: null, org_id: user.organization_id, role: user.role, created_at: "" },
    streak: { ...metrics.activity, last_activity_date: activity[0]?.activity_date ?? null },
    week: studyWeek(activity),
    library: metrics.documents,
    practice: {
      decks: metrics.flashcards.decks,
      cards: metrics.flashcards.cards,
      reviewed: metrics.flashcards.reviewed,
      exams: metrics.quizzes.total,
      attempts: metrics.quizzes.attempts,
      average_score: metrics.quizzes.average_score,
    },
    recent_chats: toResumableChats(chats, library.items),
    recent_activity: summarizeRecentActivity(activity),
  };
}
