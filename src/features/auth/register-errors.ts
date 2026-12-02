import { ApiError } from "@/src/shared/api/client";

const KNOWN_ERROR_MESSAGES: Record<string, string> = {
  email_already_registered: "Ya existe una cuenta con ese correo electrónico. Inicia sesión o usa otro correo.",
  invitation_email_mismatch: "El correo no coincide con el de la invitación.",
  invitation_invalid: "El enlace de invitación no es válido.",
  invitation_expired: "La invitación venció. Pide un enlace nuevo.",
  invitation_used: "Esta invitación ya se usó.",
};

const EMAIL_ERROR_CODES = new Set(["email_already_registered", "invitation_email_mismatch"]);

export function describeRegisterError(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    return KNOWN_ERROR_MESSAGES[error.errorCode] ?? fallback;
  }
  return fallback;
}

/** True when the student has to fix the email they typed, so the form can return to that field. */
export function isEmailError(error: unknown): boolean {
  return error instanceof ApiError && EMAIL_ERROR_CODES.has(error.errorCode);
}
