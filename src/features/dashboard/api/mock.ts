import { getMockDocuments } from "@/src/features/documents/api/mock";
import { getMockRagHistory } from "@/src/features/rag/api/mock";
import { summarizeRecentActivity } from "@/src/features/dashboard/recent-activity";
import { toRecentDocument } from "@/src/features/dashboard/recent-document";
import { studyWeek } from "@/src/features/dashboard/study-week";
import type { ActivityRecord, DashboardData } from "@/src/features/dashboard/types";
import type { StreakCalendar, StreakSummary } from "@/src/features/streaks/types";
import type { UserProfile } from "@/src/features/dashboard/user-profile";

const mockUser: UserProfile = {
  id: "usr_001",
  email: "esmeralda@universidad.edu",
  name: "Esmeralda Mendoza",
  avatar_url: null,
  org_id: "org_001",
  role: "member",
  created_at: "2026-01-15T10:00:00Z",
};

const mockStreak: StreakSummary = {
  current_streak: 12,
  longest_streak: 21,
  total_active_days: 47,
  last_activity_date: "2026-06-29",
};

function generateCalendarDays(year: number): StreakCalendar {
  const days: StreakCalendar["days"] = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().slice(0, 10);
    const isFuture = d > new Date();
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;

    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let activity_count = 0;

    if (!isFuture) {
      const seed = (d.getMonth() + 1) * d.getDate();
      if (seed % 7 !== 0) {
        level = isWeekend
          ? ((seed % 3) as 0 | 1 | 2 | 3 | 4)
          : ((seed % 5) as 0 | 1 | 2 | 3 | 4);
        activity_count = level * 3;
      }
    }

    days.push({ date: dateStr, activity_count, level });
  }

  return { year, days };
}

const mockActivity: ActivityRecord[] = [
  { id: "act_005", activity_type: "rag_message_sent", activity_date: "2026-06-29T10:30:00Z", metadata_json: { source_count: 4 } },
  { id: "act_004", activity_type: "flashcard_review", activity_date: "2026-06-28T19:10:00Z", metadata_json: null },
  { id: "act_003", activity_type: "flashcard_review", activity_date: "2026-06-28T19:00:00Z", metadata_json: null },
  { id: "act_002", activity_type: "quiz_attempt_submitted", activity_date: "2026-06-28T16:45:00Z", metadata_json: { score: 88 } },
  { id: "act_001", activity_type: "flashcard_deck_generated", activity_date: "2026-06-27T11:20:00Z", metadata_json: { card_count: 24 } },
];

export const mockDashboardData: DashboardData = {
  user: mockUser,
  streak: mockStreak,
  week: studyWeek(mockActivity, new Date("2026-06-29T12:00:00")),
  library: { total: 8, ready: 6, processing: 1, failed: 1 },
  practice: { decks: 5, cards: 120, reviewed: 156, exams: 3, attempts: 5, average_score: 82 },
  recent_chats: getMockRagHistory().map((item) => ({
    id: item.id,
    title: item.question,
    document_count: item.doc_ids.length,
    updated_at: item.created_at,
  })),
  recent_documents: getMockDocuments().slice(0, 4).map(toRecentDocument),
  recent_activity: summarizeRecentActivity(mockActivity),
};

export function getMockStreak(): StreakSummary {
  return mockDashboardData.streak;
}

export function getMockStreakCalendar(year: number): StreakCalendar {
  return generateCalendarDays(year);
}
