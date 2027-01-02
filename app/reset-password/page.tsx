import type { Metadata } from "next";
import AuthCard from "@/components/AuthCard";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "비밀번호 재설정",
  description: "새 비밀번호를 설정하세요.",
};

export default function ResetPasswordPage() {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <ResetPasswordForm />
    </AuthCard>
  );
}
