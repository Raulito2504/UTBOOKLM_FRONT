import { FormAlert } from "@/src/shared/ui/form-alert";
import type { InvitationState } from "../hooks/use-invitation";

const OWN_ORGANIZATION_HINT = "Puedes registrarte creando tu propia organización.";

export function InvitationNotice({ invitation }: { invitation: InvitationState }) {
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
        <p role="status" className="rounded-2xl border border-glass-edge px-4 py-3 text-sm">
          Te invitaron a <span className="font-medium">{invitation.preview.organization_name}</span>. Tu cuenta se
          unirá a esa organización.
        </p>
      );
    case "invalid":
      return <FormAlert>{`${invitation.message} ${OWN_ORGANIZATION_HINT}`}</FormAlert>;
  }
}
