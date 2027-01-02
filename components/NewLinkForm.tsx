"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import FolderSelect from "./FolderSelect";
import { useFolders } from "./FoldersProvider";
import LinkInput from "./LinkInput";
import { useLinks } from "./LinksProvider";

export default function NewLinkForm() {
  const router = useRouter();
  const { folders } = useFolders();
  const { addLink } = useLinks();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  // state는 다음 렌더에야 반영되므로, 연속 제출은 ref로 즉시 막는다.
  const submittingRef = useRef(false);
  const savedRef = useRef(false);

  // 이동한 페이지는 상태가 보존되므로(Activity), 저장을 마치고 벗어날 때 초기화한다.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      if (!savedRef.current) return;
      savedRef.current = false;
      submittingRef.current = false;
      form?.reset();
      setLoading(false);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;
    const data = new FormData(e.currentTarget);
    const url = String(data.get("url") ?? "").trim();
    const folder = folders.find((f) => f.id === data.get("folder"));

    if (!url) return setError("링크를 입력해 주세요.");
    if (!folder) return setError("폴더를 선택해 주세요.");

    submittingRef.current = true;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/og?url=${encodeURIComponent(url)}`);
      const og = await res.json();
      if (!res.ok) throw new Error(og.error ?? "정보를 가져오지 못했습니다.");

      const saved = await addLink({
        title: og.title,
        description: og.description,
        thumbnail: og.image ?? undefined,
        url: og.url,
        folderId: folder.id,
      });
      if (!saved) throw new Error("링크를 저장하지 못했습니다.");
      savedRef.current = true;
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "정보를 가져오지 못했습니다.",
      );
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <section className="flex-1 p-8">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="flex max-w-md flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6"
      >
        <h2 className="text-xl font-semibold leading-snug text-[var(--text)]">
          새 링크 추가
        </h2>
        <LinkInput />
        <FolderSelect />
        {error && (
          <p role="alert" className="text-sm text-[var(--error)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {loading ? "저장 중..." : "확인"}
        </button>
      </form>
    </section>
  );
}
