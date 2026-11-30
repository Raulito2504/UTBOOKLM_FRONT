export type UserRole = "admin" | "teacher" | "student";

export interface User {
  id: string;
  organization_id: string;
  email: string;
  name: string;
  role: UserRole;
  is_active: boolean;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

export interface LoginRequest { email: string; password: string }
interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

interface NewOrganizationSignup {
  organization_name: string;
  invitation_token?: never;
}

interface InvitedSignup {
  invitation_token: string;
  organization_name?: never;
}

/** The backend accepts exactly one of `organization_name` or `invitation_token`. */
export type RegisterRequest = RegisterCredentials & (NewOrganizationSignup | InvitedSignup);
export interface ForgotPasswordRequest { email: string }
export interface ResetPasswordRequest { reset_token: string; new_password: string }
export interface ForgotPasswordResponse { message: string; reset_token: string | null }
export interface MessageResponse { message: string }
