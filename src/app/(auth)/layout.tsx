import { GuestRoute } from "@/src/features/auth/guards";
import { GlassWorld } from "@/src/shared/layout/glass-world";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <GlassWorld className="flex flex-col">
      <GuestRoute>{children}</GuestRoute>
    </GlassWorld>
  );
}
