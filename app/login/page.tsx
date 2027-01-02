import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "로그인",
  description: "로그인하고 저장한 링크를 확인하세요.",
};

async function OAuthError({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (error !== "oauth") return null;

  return (
    <p role="alert" className="text-sm text-[var(--error)]">
      소셜 로그인에 실패했습니다. 다시 시도해 주세요.
    </p>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <AuthCard linkHref="/signup" linkText="회원가입">
      <Suspense>
        <OAuthError searchParams={searchParams} />
      </Suspense>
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
