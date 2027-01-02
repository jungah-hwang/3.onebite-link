import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard linkHref="/signup" linkText="회원가입">
      <LoginForm />
    </AuthCard>
  );
}
