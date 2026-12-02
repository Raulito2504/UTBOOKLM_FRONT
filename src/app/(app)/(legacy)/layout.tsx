import { PrivateRoute } from "@/src/features/auth/guards";
import { AppShell } from "@/src/shared/layout/app-shell";

/** App screens that have not adopted the glass world yet; each moves to `(glass)` in its own feature. */
export default function LegacyAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <PrivateRoute>
      <AppShell>{children}</AppShell>
    </PrivateRoute>
  );
}
