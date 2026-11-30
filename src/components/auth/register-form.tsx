"use client";

import Link from "next/link";
import { type SubmitEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { useAuth } from "@/src/features/auth/auth-context";
import type { RegisterRequest } from "@/src/features/auth/types";
import { invitationService } from "@/src/features/invitations/api/service";
import type { InvitationPreview } from "@/src/features/invitations/types";
import { ApiError } from "@/src/lib/api/client";

type InvitationState =
  | { status: "none" }
  | { status: "loading" }
  | { status: "valid"; token: string; preview: InvitationPreview }
  | { status: "invalid"; message: string };

const KNOWN_ERROR_MESSAGES: Record<string, string> = {
  email_already_registered: "Ya existe una cuenta con ese correo electrónico.",
  invitation_email_mismatch: "El correo no coincide con el de la invitación.",
  invitation_invalid: "El enlace de invitación no es válido.",
  invitation_expired: "La invitación venció. Pide un enlace nuevo.",
  invitation_used: "Esta invitación ya se usó.",
};
const PREVIEW_FAILED_MESSAGE = "No se pudo verificar la invitación.";
const REGISTER_FAILED_MESSAGE = "No fue posible crear la cuenta. Intenta de nuevo.";
const OWN_ORGANIZATION_HINT = "Puedes registrarte creando tu propia organización.";

export function RegisterForm({ invitationToken }: { invitationToken?: string }) {
  const router = useRouter();
  const { register } = useAuth();
  const invitation = useInvitation(invitationToken);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    const form = new FormData(event.currentTarget);
    if (readPassword(form) !== String(form.get("confirmPassword") ?? "")) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      await register(buildRegisterRequest(form, invitation));
      router.replace("/dashboard");
    } catch (cause) {
      setError(describeError(cause, REGISTER_FAILED_MESSAGE));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <InvitationNotice invitation={invitation} />
      <Input
        label="Nombre completo"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Esmeralda Mendoza"
        disabled={isSubmitting}
        required
      />
      {invitation.status !== "valid" && (
        <Input
          label="Nombre de la organización"
          name="organization_name"
          type="text"
          autoComplete="organization"
          placeholder="Universidad Tecnológica"
          disabled={isSubmitting}
          required
        />
      )}
      <EmailField invitation={invitation} disabled={isSubmitting} />
      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium text-foreground">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            minLength={8}
            maxLength={128}
            disabled={isSubmitting}
            required
            className="h-11 w-full rounded-lg border border-border bg-card px-3.5 pr-11 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            disabled={isSubmitting}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted hover:text-foreground"
          >
            {showPassword ? "Ocultar" : "Ver"}
          </button>
        </div>
        <p className="text-xs text-muted">
          Usa al menos 8 caracteres con letras y números.
        </p>
      </div>
      <Input
        label="Confirmar contraseña"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        placeholder="Repite tu contraseña"
        minLength={8}
        maxLength={128}
        disabled={isSubmitting}
        required
      />
      <label className="flex items-start gap-2 text-sm text-muted">
        <input
          type="checkbox"
          name="terms"
          required
          disabled={isSubmitting}
          className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
        />
        <span>
          Acepto los{" "}
          <Link href="#" className="font-medium text-primary">
            términos de uso
          </Link>{" "}
          y la{" "}
          <Link href="#" className="font-medium text-primary">
            política de privacidad
          </Link>
          .
        </span>
      </label>
      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
      <Button
        type="submit"
        fullWidth
        disabled={isSubmitting || invitation.status === "loading"}
      >
        {isSubmitting ? "Creando cuenta…" : "Crear cuenta"}
      </Button>
      <p className="text-center text-sm text-muted">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-primary hover:text-primary-hover">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}

function InvitationNotice({ invitation }: { invitation: InvitationState }) {
  switch (invitation.status) {
    case "none":
      return null;
    case "loading":
      return (
        <p role="status" className="text-sm text-muted">
          Verificando invitación…
        </p>
      );
    case "valid":
      return (
        <p
          role="status"
          className="rounded-xl border border-primary/20 bg-primary-light px-4 py-3 text-sm text-primary"
        >
          Te invitaron a {invitation.preview.organization_name}.
        </p>
      );
    case "invalid":
      return (
        <p
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {invitation.message} {OWN_ORGANIZATION_HINT}
        </p>
      );
  }
}

function EmailField({
  invitation,
  disabled,
}: {
  invitation: InvitationState;
  disabled: boolean;
}) {
  if (invitation.status === "valid") {
    return (
      <Input
        key="invited-email"
        label="Correo electrónico"
        name="email"
        type="email"
        defaultValue={invitation.preview.email}
        readOnly
        required
      />
    );
  }

  return (
    <Input
      key="free-email"
      label="Correo electrónico"
      name="email"
      type="email"
      autoComplete="email"
      placeholder="tu@universidad.edu"
      disabled={disabled}
      required
    />
  );
}

function useInvitation(token?: string): InvitationState {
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
        setInvitation({
          status: "invalid",
          message: describeError(cause, PREVIEW_FAILED_MESSAGE),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return invitation;
}

function buildRegisterRequest(
  form: FormData,
  invitation: InvitationState,
): RegisterRequest {
  const credentials = {
    name: readText(form, "name"),
    email: readText(form, "email"),
    password: readPassword(form),
  };

  if (invitation.status === "valid") {
    return { ...credentials, invitation_token: invitation.token };
  }
  return { ...credentials, organization_name: readText(form, "organization_name") };
}

function readText(form: FormData, field: string): string {
  return String(form.get(field) ?? "").trim();
}

function readPassword(form: FormData): string {
  return String(form.get("password") ?? "");
}

function describeError(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    return KNOWN_ERROR_MESSAGES[error.errorCode] ?? fallback;
  }
  return fallback;
}
