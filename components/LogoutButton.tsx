"use client";

import { useCallback, useState } from "react";
import Toast from "./Toast";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const closeToast = useCallback(() => setError(""), []);

  const handleLogout = async () => {
    setLoading(true);
    // 다른 기기의 로그인은 유지하고 이 브라우저만 로그아웃한다.
    const { error } = await createClient().auth.signOut({ scope: "local" });
    if (error) {
      setError("로그아웃에 실패했습니다. 잠시 후 다시 시도해 주세요.");
      setLoading(false);
      return;
    }
    // 이전 사용자의 화면 상태가 남지 않도록 전체 새로고침으로 이동한다.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  };

  return (
    <>
      {error && <Toast message={error} onClose={closeToast} />}
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="item-hover shrink-0 rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] disabled:opacity-40"
      >
        {loading ? "로그아웃 중..." : "로그아웃"}
      </button>
    </>
  );
}
