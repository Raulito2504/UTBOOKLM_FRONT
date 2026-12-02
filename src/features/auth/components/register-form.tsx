"use client";

import Link from "next/link";
import { type RefObject, type SubmitEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/features/auth/auth-context";
import type { RegisterRequest } from "@/src/features/auth/types";
import { ActionButton } from "@/src/shared/ui/action-button";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { type InvitationState, useInvitation } from "../hooks/use-invitation";
import { describeRegisterError, isEmailError } from "../register-errors";
import { InvitationNotice } from "./invitation-notice";
import { RegisterStepFields } from "./register-step-fields";
import { registerSteps } from "./register-steps";
import { StepProgress } from "./step-progress";

const REGISTER_FAILED_MESSAGE = "No fue posible crear la cuenta. Intenta de nuevo en un momento.";
const PASSWORD_MISMATCH_MESSAGE = "Las contraseñas no coinciden.";
const FIRST_STEP = 0;

/**
 * Register in short steps inside one form. Every step is a fieldset: the inactive ones are hidden and the
 * ones ahead are disabled, so native validation checks only the current step and "Siguiente" can be a real
 * submit (Enter advances). Earlier steps stay enabled, so the last submit carries every field.
 */
export function RegisterForm({ invitationToken }: { invitationToken?: string }) {
  const router = useRouter();
  const { register } = useAuth();
  const invitation = useInvitation(invitationToken);
  const steps = registerSteps(invitation.status === "valid");
  const [stepIndex, setStepIndex] = useState(FIRST_STEP);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const isLastStep = stepIndex === steps.length - 1;

  useFocusFirstFieldOnStepChange(formRef, stepIndex);

  function goToStep(index: number) {
    setError("");
    setStepIndex(index);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    if (!isLastStep) {
      goToStep(stepIndex + 1);
      return;
    }
    const form = new FormData(event.currentTarget);
    if (!passwordsMatch(form)) {
      setError(PASSWORD_MISMATCH_MESSAGE);
      return;
    }
    await createAccount(form);
  }

  async function createAccount(form: FormData) {
    setIsSubmitting(true);
    setError("");
    try {
      await register(buildRegisterRequest(form, invitation));
      router.replace("/dashboard");
    } catch (cause) {
      if (isEmailError(cause)) setStepIndex(FIRST_STEP);
      setError(describeRegisterError(cause, REGISTER_FAILED_MESSAGE));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
      <StepProgress steps={steps} currentIndex={stepIndex} />
      <InvitationNotice invitation={invitation} />
      {steps.map((step, index) => (
        <fieldset
          key={step.id}
          hidden={index !== stepIndex}
          disabled={isSubmitting || index > stepIndex}
          className="motion-rise flex flex-col gap-5"
        >
          <legend className="sr-only">{step.title}</legend>
          <RegisterStepFields stepId={step.id} invitation={invitation} />
        </fieldset>
      ))}
      {error && <FormAlert>{error}</FormAlert>}
      <div className="flex gap-3">
        {stepIndex > FIRST_STEP && (
          <ActionButton variant="outline" onClick={() => goToStep(stepIndex - 1)} disabled={isSubmitting}>
            Atrás
          </ActionButton>
        )}
        <ActionButton type="submit" disabled={isSubmitting || invitation.status === "loading"} className="flex-1">
          {submitLabel(isSubmitting, isLastStep)}
        </ActionButton>
      </div>
      <p className="text-center text-sm text-muted">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}

/**
 * Moves focus to the new step's first editable field, so keyboard and screen reader users land where the
 * step starts. Remembers the last focused step, so the first render (and Strict Mode's second effect run)
 * focuses nothing.
 */
function useFocusFirstFieldOnStepChange(formRef: RefObject<HTMLFormElement | null>, stepIndex: number) {
  const focusedStep = useRef(stepIndex);

  useEffect(() => {
    if (focusedStep.current === stepIndex) return;
    focusedStep.current = stepIndex;
    formRef.current?.querySelector<HTMLInputElement>("fieldset:not([hidden]) input:not([readonly])")?.focus();
  }, [formRef, stepIndex]);
}

function submitLabel(isSubmitting: boolean, isLastStep: boolean): string {
  if (isSubmitting) return "Creando cuenta…";
  return isLastStep ? "Crear cuenta" : "Siguiente";
}

function passwordsMatch(form: FormData): boolean {
  return readPassword(form) === String(form.get("confirmPassword") ?? "");
}

function buildRegisterRequest(form: FormData, invitation: InvitationState): RegisterRequest {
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
