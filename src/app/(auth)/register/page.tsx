import { AuthShell } from "@/src/features/auth/components/auth-shell";
import { RegisterForm } from "@/src/features/auth/components/register-form";

interface RegisterPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const { token } = await searchParams;
  const invitationToken = typeof token === "string" ? token : undefined;

  return (
    <AuthShell
      title="Crea tu cuenta."
      turn="Empieza con tus apuntes."
      switchTo={{ href: "/login", label: "Iniciar sesión" }}
    >
      <RegisterForm key={invitationToken} invitationToken={invitationToken} />
    </AuthShell>
  );
}
