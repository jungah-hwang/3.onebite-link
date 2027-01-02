"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import AuthInput from "./AuthInput";
import Toast from "./Toast";
import { createClient } from "@/utils/supabase/client";

const ERROR_MESSAGES: Record<string, string> = {
  validation_failed: "이메일 형식이 올바르지 않습니다.",
  email_address_invalid: "사용할 수 없는 이메일 주소입니다.",
  email_address_not_authorized: "메일을 보낼 수 없는 이메일 주소입니다.",
  over_email_send_rate_limit:
    "메일 발송 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};
const DEFAULT_ERROR = "메일 발송에 실패했습니다. 잠시 후 다시 시도해 주세요.";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  // state는 다음 렌더에야 반영되므로, 연속 제출은 ref로 즉시 막는다.
  const submittingRef = useRef(false);
  const closeToast = useCallback(() => setError(""), []);

  // 페이지를 벗어나도 상태가 보존되므로(Activity), 안내 문구는 지운다.
  useLayoutEffect(
    () => () => {
      setError("");
      setSent(false);
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    setSent(false);
    setError("");
    try {
      const { error } = await createClient().auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: `${window.location.origin}/auth/callback` },
      );
      if (error) {
        setError(ERROR_MESSAGES[error.code ?? ""] ?? DEFAULT_ERROR);
      } else {
        setSent(true);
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
        <button
          type="submit"
          disabled={!email.trim() || loading}
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "발송 중..." : "비밀번호 재설정 링크 발송"}
        </button>
        {sent && (
          <p role="status" className="text-sm text-[var(--text)]">
            가입된 이메일이라면 재설정 링크가 발송됩니다. 메일의 링크는 지금 이
            브라우저에서 열어 주세요.
          </p>
        )}
      </form>
    </>
  );
}
