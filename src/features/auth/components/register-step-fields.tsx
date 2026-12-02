import { TextField } from "@/src/shared/ui/text-field";
import type { InvitationState } from "../hooks/use-invitation";
import { PasswordField } from "./password-field";
import type { RegisterStepId } from "./register-steps";

interface RegisterStepFieldsProps {
  stepId: RegisterStepId;
  invitation: InvitationState;
}

export function RegisterStepFields({ stepId, invitation }: RegisterStepFieldsProps) {
  switch (stepId) {
    case "you":
      return (
        <>
          <TextField label="Nombre completo" name="name" autoComplete="name" placeholder="Juan Pérez" required />
          <EmailField invitation={invitation} />
        </>
      );
    case "organization":
      return (
        <TextField
          label="Nombre de la organización"
          name="organization_name"
          autoComplete="organization"
          placeholder="Universidad Tecnológica"
          hint="Se crea con tu cuenta. Después puedes invitar a tus compañeros."
          required
        />
      );
    case "password":
      return (
        <>
          <PasswordField
            label="Contraseña"
            name="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            hint="Usa al menos 8 caracteres con letras y números."
            required
          />
          <PasswordField
            label="Confirmar contraseña"
            name="confirmPassword"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />
        </>
      );
  }
}

/** An invitation is tied to one email, so an invited student sees it fixed. */
function EmailField({ invitation }: { invitation: InvitationState }) {
  const invitedEmail = invitation.status === "valid" ? invitation.preview.email : undefined;

  return (
    <TextField
      key={invitedEmail ?? "free-email"}
      label="Correo electrónico"
      name="email"
      type="email"
      autoComplete="email"
      placeholder="tu@universidad.edu"
      defaultValue={invitedEmail}
      readOnly={Boolean(invitedEmail)}
      required
    />
  );
}
