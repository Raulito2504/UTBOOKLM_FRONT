import { AuthShell } from "@/src/features/auth/components/auth-shell";
import { LoginForm } from "@/src/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthShell
      title="Bienvenido de nuevo."
      turn="Tus apuntes te esperan."
      switchTo={{ href: "/register", label: "Crear cuenta" }}
    >
      <LoginForm />
    </AuthShell>
  );
}
