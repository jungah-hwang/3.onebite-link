import AuthCard from "@/components/AuthCard";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <ResetPasswordForm />
    </AuthCard>
  );
}
