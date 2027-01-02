import { Suspense } from "react";
import AuthCard from "@/components/AuthCard";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

async function LinkError({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (error !== "link") return null;

  return (
    <p role="alert" className="text-sm text-[var(--error)]">
      재설정 링크가 만료되었거나 올바르지 않습니다. 링크를 다시 받아 주세요.
    </p>
  );
}

export default function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <Suspense>
        <LinkError searchParams={searchParams} />
      </Suspense>
      <ForgotPasswordForm />
    </AuthCard>
  );
}
