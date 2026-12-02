import type { ActivityRecord, StudyDay } from "./types";

const DAYS_IN_WEEK = 7;
/** "lun", "mar", "mié": the narrow form repeats letters (M for martes and miércoles). */
const weekdayFormat = new Intl.DateTimeFormat("es-MX", { weekday: "short" });

/**
 * The last seven days ending today, each marked studied when it has at least one activity. Days are compared
 * in the student's local time, so a late-night session counts for the day the student lived it.
 */
export function studyWeek(records: ActivityRecord[], today = new Date()): StudyDay[] {
  const studiedDays = new Set(records.map((record) => localDateKey(new Date(record.activity_date))));
  const todayKey = localDateKey(today);

  return Array.from({ length: DAYS_IN_WEEK }, (_, index) => {
    const day = new Date(today);
    day.setDate(today.getDate() - (DAYS_IN_WEEK - 1 - index));
    const key = localDateKey(day);
    return { date: key, weekday: weekdayFormat.format(day).replace(".", ""), isStudied: studiedDays.has(key), isToday: key === todayKey };
  });
}

function localDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
