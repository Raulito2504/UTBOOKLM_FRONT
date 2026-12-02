"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/features/auth/auth-context";

/** Signs the student out and always lands on `/login`, even when the server-side revocation fails. */
export function useSignOut() {
  const { logout } = useAuth();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOut() {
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

  return { signOut, isSigningOut };
}
