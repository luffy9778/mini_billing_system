import LoginForm from "@/features/auth/components/LoginForm";
import LoginPageGuard from "@/features/auth/components/LoginPageGuard";

export default function LoginPage() {
  return (
    <LoginPageGuard>
      <LoginForm />
    </LoginPageGuard>
  );
}
