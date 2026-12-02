"use client";

import Link from "next/link";
import { type SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/features/auth/auth-context";
import { ApiError } from "@/src/shared/api/client";
import { ActionButton } from "@/src/shared/ui/action-button";
import { Checkbox } from "@/src/shared/ui/checkbox";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { TextField } from "@/src/shared/ui/text-field";
import { PasswordField } from "./password-field";

const INVALID_CREDENTIALS_MESSAGE = "Correo o contraseña incorrectos. Revisa los dos e intenta de nuevo.";
const LOGIN_FAILED_MESSAGE = "No fue posible iniciar sesión. Intenta de nuevo en un momento.";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setError("");
    try {
      await login(readCredentials(form), form.get("remember") === "on");
      router.replace("/dashboard");
    } catch (cause) {
      setError(describeLoginError(cause));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@universidad.edu"
        disabled={isSubmitting}
        required
      />
      <PasswordField
        label="Contraseña"
        name="password"
        autoComplete="current-password"
        disabled={isSubmitting}
        required
      />
      <Checkbox label="Recordarme en este dispositivo" name="remember" disabled={isSubmitting} />
      {error && <FormAlert>{error}</FormAlert>}
      <ActionButton type="submit" disabled={isSubmitting} className="mt-1 w-full">
        {isSubmitting ? "Iniciando sesión…" : "Iniciar sesión"}
      </ActionButton>
      <p className="text-center text-sm text-muted">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
          Crea una
        </Link>
      </p>
    </form>
  );
}

function readCredentials(form: FormData) {
  return {
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  };
}

function describeLoginError(cause: unknown): string {
  const isInvalidCredentials = cause instanceof ApiError && cause.errorCode === "invalid_credentials";
  return isInvalidCredentials ? INVALID_CREDENTIALS_MESSAGE : LOGIN_FAILED_MESSAGE;
}
