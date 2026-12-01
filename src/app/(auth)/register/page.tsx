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
      title="Crea tu cuenta"
      subtitle="Regístrate para subir material académico y aprovechar el motor RAG de UTBookLM."
    >
      <RegisterForm key={invitationToken} invitationToken={invitationToken} />
    </AuthShell>
  );
}
