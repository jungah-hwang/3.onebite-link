"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import AuthInput from "./AuthInput";
import Toast from "./Toast";
import { createClient } from "@/utils/supabase/client";

const ERROR_MESSAGES: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  weak_password: "비밀번호가 너무 약합니다. 더 길고 복잡하게 입력해 주세요.",
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  email_address_not_authorized: "인증 메일을 보낼 수 없는 이메일 주소입니다.",
  validation_failed: "이메일 또는 비밀번호 형식이 올바르지 않습니다.",
  signup_disabled: "현재 회원가입을 받지 않습니다.",
  email_provider_disabled: "현재 이메일 회원가입을 사용할 수 없습니다.",
  over_email_send_rate_limit:
    "인증 메일 발송 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};
const DEFAULT_ERROR = "회원가입에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // state는 다음 렌더에야 반영되므로, 연속 제출은 ref로 즉시 막는다.
  const submittingRef = useRef(false);
  const closeToast = useCallback(() => setError(""), []);
  const filled = email.trim() && password && passwordConfirm;

  // 페이지를 벗어나도 상태가 보존되므로(Activity), 토스트와 비밀번호는 지운다.
  useLayoutEffect(
    () => () => {
      setError("");
      setPassword("");
      setPasswordConfirm("");
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filled || submittingRef.current) return;
    if (password !== passwordConfirm) {
      return setError("비밀번호가 일치하지 않습니다.");
    }

    submittingRef.current = true;
    setLoading(true);
    setError("");
    try {
      const { data, error } = await createClient().auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) {
        setError(ERROR_MESSAGES[error.code ?? ""] ?? DEFAULT_ERROR);
      } else if (data.user?.identities?.length === 0) {
        // 이메일 확인이 켜져 있으면 이미 가입된 이메일도 error 없이 identities만 비어 온다.
        setError(ERROR_MESSAGES.user_already_exists);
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
          autoComplete="new-password"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <AuthInput
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 다시 입력하세요"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || loading}
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "가입 중..." : "회원가입"}
        </button>
      </form>
    </>
  );
}
