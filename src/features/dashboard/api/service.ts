import { apiClient } from "@/src/shared/api/client";
import { USE_MOCK_DATA } from "@/src/shared/api/config";
import { delay } from "@/src/shared/utils/delay";
import { listDocuments } from "@/src/features/documents/api/service";
import { listChats } from "@/src/features/rag/api/service";
import { summarizeRecentActivity } from "@/src/features/dashboard/recent-activity";
import { studyWeek } from "@/src/features/dashboard/study-week";
import { toRecentDocument } from "@/src/features/dashboard/recent-document";
import { RESUME_LIMIT } from "@/src/features/dashboard/resume-limit";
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

export async function getDashboardData(): Promise<DashboardData> {
  if (USE_MOCK_DATA) {
    await delay(300);
    return mockDashboardData;
  }

  const [user, metrics, activity, chats, documents] = await Promise.all([
    apiClient<ApiUser>("/users/me"),
    apiClient<DashboardMetrics>("/dashboard/metrics"),
    apiClient<ActivityRecord[]>("/dashboard/activity?limit=100&offset=0"),
    listChats(),
    listDocuments(1, RESUME_LIMIT),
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
    recent_chats: chats.slice(0, RESUME_LIMIT),
    recent_documents: documents.items.map(toRecentDocument),
    recent_activity: summarizeRecentActivity(activity),
  };
}
