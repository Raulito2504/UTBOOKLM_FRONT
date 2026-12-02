export type RegisterStepId = "you" | "organization" | "password";

export interface RegisterStep {
  id: RegisterStepId;
  title: string;
}

const YOU: RegisterStep = { id: "you", title: "Tus datos" };
const ORGANIZATION: RegisterStep = { id: "organization", title: "Tu organización" };
const PASSWORD: RegisterStep = { id: "password", title: "Tu contraseña" };

/** An invited student joins the inviting organization, so they skip naming one. */
export function registerSteps(isInvited: boolean): RegisterStep[] {
  return isInvited ? [YOU, PASSWORD] : [YOU, ORGANIZATION, PASSWORD];
}
