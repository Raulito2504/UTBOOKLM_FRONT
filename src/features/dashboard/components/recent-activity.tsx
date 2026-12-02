import { GlassCardLink } from "@/src/shared/ui/glass-card-link";
import type { RecentActivity } from "@/src/features/dashboard/types";
import { formatWhen } from "@/src/shared/utils/format-date";
import { CardFacts } from "@/src/shared/ui/card-parts";
import { DashboardSection } from "./dashboard-section";

/**
 * The latest study activity, already summed up and capped by `summarizeRecentActivity`: one card each, linking
 * to the screen where that activity continues.
 */
export function RecentActivitySection({ activities }: { activities: RecentActivity[] }) {
  return (
    <DashboardSection
      id="recent-activity"
      title="Actividad reciente"
      cardCount={activities.length}
      columns={3}
      emptyMessage="Aún no hay actividad. Lo que estudies aparecerá aquí."
    >
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </DashboardSection>
  );
}

function ActivityCard({ activity }: { activity: RecentActivity }) {
  return (
    <li className="flex">
      <GlassCardLink href={activity.href} className="w-full">
        <p className="text-lg font-medium leading-snug tracking-tight">{activity.title}</p>
        <CardFacts>
          {activity.detail && `${activity.detail} · `}
          <time dateTime={activity.timestamp}>{formatWhen(activity.timestamp)}</time>
        </CardFacts>
      </GlassCardLink>
    </li>
  );
}
