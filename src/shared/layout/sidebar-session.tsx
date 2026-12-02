"use client";

import { Button } from "@/src/shared/ui/button";
import { initialsOf } from "@/src/shared/utils/initials";
import { useAuth } from "@/src/features/auth/auth-context";
import { useSignOut } from "@/src/features/auth/hooks/use-sign-out";
import type { User } from "@/src/features/auth/types";

/** Shows who is signed in and lets them sign out. */
export function SidebarSession() {
  const { user } = useAuth();
  const { signOut, isSigningOut } = useSignOut();

  if (!user) return null;

  return (
    <div className="space-y-3">
      <UserSummary user={user} />
      <Button
        variant="secondary"
        fullWidth
        onClick={signOut}
        disabled={isSigningOut}
      >
        {isSigningOut ? "Cerrando sesión..." : "Cerrar sesión"}
      </Button>
    </div>
  );
}

function UserSummary({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary"
        aria-hidden
      >
        {initialsOf(user.name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
        <p className="truncate text-xs text-muted" title={user.email}>
          {user.email}
        </p>
      </div>
    </div>
  );
}
