export type StatusTone = "done" | "pending" | "failed";

/**
 * The 6px dot of a status label. Foreground for a finished or running state (pulsing while it runs, still with
 * reduced motion), red only for a failure (the Red Means Failed Rule).
 */
export function StatusDot({ tone }: { tone: StatusTone }) {
  const color = tone === "failed" ? "bg-error" : "bg-foreground";
  const pulse = tone === "pending" ? "motion-safe:animate-pulse" : "";

  return <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${color} ${pulse}`} />;
}
