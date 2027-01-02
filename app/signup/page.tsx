import type { Metadata } from "next";
import AuthCard from "@/components/AuthCard";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "회원가입",
  description: "가입하고 나만의 링크 보관함을 만드세요.",
};

export default function SignupPage() {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <SignupForm />
    </AuthCard>
  );
}
