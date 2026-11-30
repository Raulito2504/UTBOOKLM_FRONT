"use client";

import { type SubmitEvent, useState } from "react";
import { Button } from "@/src/components/ui/button";
import { DismissibleAlert } from "@/src/components/ui/dismissible-alert";
import { Input } from "@/src/components/ui/input";
import { invitationService } from "@/src/features/invitations/api/service";
import type { Invitation } from "@/src/features/invitations/types";
import { ApiError } from "@/src/lib/api/client";

const COPY_FAILED_MESSAGE =
  "No se pudo copiar. Selecciona el enlace y cópialo a mano.";

export function InviteMemberPanel() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setAlertMessage(null);
    try {
      setInvitation(await invitationService.create({ email: email.trim() }));
      setCopied(false);
      setEmail("");
    } catch (error) {
      setAlertMessage(describeInvitationError(error));
    } finally {
      setPending(false);
    }
  }

  async function handleCopy(inviteUrl: string) {
    setAlertMessage(null);
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
    } catch {
      setCopied(false);
      setAlertMessage(COPY_FAILED_MESSAGE);
    }
  }

  return (
    <section className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-foreground">
        Invitar a tu organización
      </h2>
      <p className="mt-1 text-sm text-muted">
        Genera un enlace de registro para un correo. Vence en 7 días.
      </p>

      {alertMessage && (
        <div className="mt-4">
          <DismissibleAlert
            message={alertMessage}
            onDismiss={() => setAlertMessage(null)}
          />
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4">
        <Input
          label="Correo electrónico"
          name="invitation_email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="persona@universidad.edu"
          required
        />
        <Button type="submit" className="mt-4" disabled={pending}>
          {pending ? "Generando..." : "Generar enlace"}
        </Button>
      </form>

      {invitation && (
        <InvitationLink
          inviteUrl={invitation.invite_url}
          copied={copied}
          onCopy={handleCopy}
        />
      )}
    </section>
  );
}

function InvitationLink({
  inviteUrl,
  copied,
  onCopy,
}: {
  inviteUrl: string;
  copied: boolean;
  onCopy: (inviteUrl: string) => void;
}) {
  return (
    <div className="mt-6">
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <Input
            label="Enlace de invitación"
            name="invite_url"
            value={inviteUrl}
            readOnly
          />
        </div>
        <Button variant="secondary" onClick={() => onCopy(inviteUrl)}>
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </div>
      <p className="mt-2 text-xs text-muted">
        El correo está desactivado en desarrollo: comparte este enlace tú mismo.
      </p>
    </div>
  );
}

function describeInvitationError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.errorCode === "email_already_registered") {
      return "Ese correo ya tiene una cuenta.";
    }
    if (error.status === 422) return "Revisa el correo electrónico.";
  }
  return "No se pudo generar la invitación. Intenta de nuevo.";
}
