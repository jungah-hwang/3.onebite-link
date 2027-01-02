"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import AuthInput from "./AuthInput";
import Toast from "./Toast";
import { createClient } from "@/utils/supabase/client";

const ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  email_not_confirmed:
    "이메일 인증이 완료되지 않았습니다. 받은 메일함을 확인해 주세요.",
  validation_failed: "이메일 또는 비밀번호 형식이 올바르지 않습니다.",
  user_banned: "이용이 제한된 계정입니다.",
  email_provider_disabled: "현재 이메일 로그인을 사용할 수 없습니다.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};
const DEFAULT_ERROR = "로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // state는 다음 렌더에야 반영되므로, 연속 제출은 ref로 즉시 막는다.
  const submittingRef = useRef(false);
  const closeToast = useCallback(() => setError(""), []);
  const filled = email.trim() && password;

  // 페이지를 벗어나도 상태가 보존되므로(Activity), 토스트와 비밀번호는 지운다.
  useLayoutEffect(
    () => () => {
      setError("");
      setPassword("");
    },
    [],
  );

  // 카카오 화면에서 뒤로 가기로 돌아오면(bfcache) 잠금이 남아 있으므로 푼다.
  useEffect(() => {
    const unlock = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      submittingRef.current = false;
      setLoading(false);
    };
    window.addEventListener("pageshow", unlock);
    return () => window.removeEventListener("pageshow", unlock);
  }, []);

  const handleKakaoLogin = async () => {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    setError("");
    try {
      // 성공하면 카카오 로그인 화면으로 이동한다.
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "kakao",
        options: { redirectTo: `${window.location.origin}/auth/oauth` },
      });
      if (!error) return;
    } catch {}
    setError("카카오 로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    submittingRef.current = false;
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filled || submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    setError("");
    try {
      const { error } = await createClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setError(ERROR_MESSAGES[error.code ?? ""] ?? DEFAULT_ERROR);
      } else {
        // 로그인 전에 캐시된 리다이렉트가 쓰이지 않도록 전체 새로고침으로 이동한다.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/");
        return; // 이동할 때까지 버튼은 비활성 상태로 둔다.
      }
    } catch {
      setError(DEFAULT_ERROR);
    }
    submittingRef.current = false;
    setLoading(false);
  };

  return (
    <>
      {error && <Toast message={error} onClose={closeToast} />}
      {/* 형식 검사는 서버 응답을 한국어 토스트로 보여주기 위해 noValidate */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthInput
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || loading}
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>
        <button
          type="button"
          onClick={handleKakaoLogin}
          disabled={loading}
          className="rounded-md transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Image
            src="/kakao_login_large_wide.png"
            alt="카카오 로그인"
            width={600}
            height={90}
            className="h-auto w-full"
          />
        </button>
      </form>
    </>
  );
}
