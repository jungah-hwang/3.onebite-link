"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import AuthInput from "./AuthInput";
import Toast from "./Toast";
import { createClient } from "@/utils/supabase/client";

const ERROR_MESSAGES: Record<string, string> = {
  same_password: "기존과 다른 비밀번호를 입력해 주세요.",
  weak_password: "비밀번호가 너무 약합니다. 더 길고 복잡하게 입력해 주세요.",
  session_not_found: "링크가 만료되었습니다. 재설정 링크를 다시 받아 주세요.",
  reauthentication_needed:
    "다시 인증이 필요합니다. 재설정 링크를 다시 받아 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};
const DEFAULT_ERROR =
  "비밀번호를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // state는 다음 렌더에야 반영되므로, 연속 제출은 ref로 즉시 막는다.
  const submittingRef = useRef(false);
  const closeToast = useCallback(() => setError(""), []);
  const filled = password && passwordConfirm;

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
      const { error } = await createClient().auth.updateUser({ password });
      if (error) {
        setError(ERROR_MESSAGES[error.code ?? ""] ?? DEFAULT_ERROR);
      } else {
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
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthInput
          label="새 비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 입력하세요"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <AuthInput
          label="새 비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="새 비밀번호를 다시 입력하세요"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
        />
        <button
          type="submit"
          disabled={!filled || loading}
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "변경 중..." : "비밀번호 변경"}
        </button>
      </form>
    </>
  );
}
