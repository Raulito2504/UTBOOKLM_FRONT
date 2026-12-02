import { PrivateRoute } from "@/src/features/auth/guards";
import { GlassAppShell } from "@/src/shared/layout/glass-app-shell";
import { GlassWorld } from "@/src/shared/layout/glass-world";

/** App screens in the glass world: the session check already renders inside the world. */
export default function GlassAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <GlassWorld>
      <PrivateRoute>
        <GlassAppShell>{children}</GlassAppShell>
      </PrivateRoute>
    </GlassWorld>
  );
}
