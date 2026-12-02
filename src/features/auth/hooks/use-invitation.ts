"use client";

import { useEffect, useState } from "react";
import { invitationService } from "@/src/features/invitations/api/service";
import type { InvitationPreview } from "@/src/features/invitations/types";
import { describeRegisterError } from "../register-errors";

export type InvitationState =
  | { status: "none" }
  | { status: "loading" }
  | { status: "valid"; token: string; preview: InvitationPreview }
  | { status: "invalid"; message: string };

const PREVIEW_FAILED_MESSAGE = "No se pudo verificar la invitación.";

/** Checks the invitation token from the register link, if there is one. */
export function useInvitation(token?: string): InvitationState {
  const [invitation, setInvitation] = useState<InvitationState>(
    token ? { status: "loading" } : { status: "none" },
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    invitationService
      .preview(token)
      .then((preview) => {
        if (!cancelled) setInvitation({ status: "valid", token, preview });
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        setInvitation({ status: "invalid", message: describeRegisterError(cause, PREVIEW_FAILED_MESSAGE) });
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return invitation;
}
