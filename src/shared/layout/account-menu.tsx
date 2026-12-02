"use client";

import type { ComponentProps, Ref } from "react";
import { Avatar } from "@/src/shared/ui/avatar";
import { ActionButton } from "@/src/shared/ui/action-button";
import { Glass } from "@/src/shared/ui/glass";
import { initialsOf } from "@/src/shared/utils/initials";
import { useAuth } from "@/src/features/auth/auth-context";
import { useSignOut } from "@/src/features/auth/hooks/use-sign-out";

export const ACCOUNT_MENU_ID = "account-menu";

/** The signed-in student's avatar, the trigger of the account panel. */
export function AccountMenuButton(props: Omit<ComponentProps<"button">, "type" | "aria-controls">) {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <button type="button" aria-label="Tu cuenta" aria-controls={ACCOUNT_MENU_ID} className="flex rounded-full" {...props}>
      <Avatar initials={initialsOf(user.name)} name={user.name} size="sm" />
    </button>
  );
}

/** Who is signed in, and "Cerrar sesión". Full width on mobile, a 18rem panel under the avatar from `sm`. */
export function AccountMenuPanel({ ref }: { ref: Ref<HTMLDivElement> }) {
  const { user } = useAuth();
  const { signOut, isSigningOut } = useSignOut();
  if (!user) return null;

  return (
    <div ref={ref} id={ACCOUNT_MENU_ID} className="absolute inset-x-4 top-full mt-3 sm:left-auto sm:right-6 sm:w-72">
      <Glass className="p-5">
        <div className="flex items-center gap-3">
          <Avatar initials={initialsOf(user.name)} name={user.name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-sm text-muted" title={user.email}>
              {user.email}
            </p>
          </div>
        </div>
        <ActionButton variant="outline" size="sm" className="mt-5 w-full" onClick={signOut} disabled={isSigningOut}>
          {isSigningOut ? "Cerrando sesión…" : "Cerrar sesión"}
        </ActionButton>
      </Glass>
    </div>
  );
}
