import AuthCard from "@/components/AuthCard";
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <SignupForm />
    </AuthCard>
  );
}
