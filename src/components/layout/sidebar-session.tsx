"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { useAuth } from "@/src/features/auth/auth-context";
import type { User } from "@/src/features/auth/types";

/** Shows who is signed in and lets them sign out. */
export function SidebarSession() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (!user) return null;

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await logout();
    } catch {
      // logout() always clears the local session; a failed server-side
      // revocation must not keep the user on a protected page.
    } finally {
      router.replace("/login");
    }
  }

  return (
    <div className="space-y-3">
      <UserSummary user={user} />
      <Button
        variant="secondary"
        fullWidth
        onClick={handleSignOut}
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

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = words.slice(0, 2).map((word) => word[0]);
  return initials.join("").toUpperCase() || "?";
}
