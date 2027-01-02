import Link from "next/link";
import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard linkHref="/signup" linkText="회원가입">
      <LoginForm />
      <Link
        href="/forgot-password"
        className="self-center text-sm text-[var(--accent-text)] hover:underline"
      >
        비밀번호 찾기
      </Link>
    </AuthCard>
  );
}
