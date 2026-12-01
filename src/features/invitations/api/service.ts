import { apiClient } from "@/src/shared/api/client";
import type { CreateInvitationRequest, Invitation, InvitationPreview } from "../types";

export const invitationService = {
  create: (body: CreateInvitationRequest) => apiClient<Invitation>("/orgs/invitations", { method: "POST", body: JSON.stringify(body) }),
  preview: (token: string) => apiClient<InvitationPreview>(`/orgs/invitations/${encodeURIComponent(token)}`),
};
