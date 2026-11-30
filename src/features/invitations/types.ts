export interface CreateInvitationRequest {
  email: string;
}

export interface Invitation {
  id: string;
  email: string;
  expires_at: string;
  invite_url: string;
}

export interface InvitationPreview {
  organization_name: string;
  email: string;
  expires_at: string;
}
