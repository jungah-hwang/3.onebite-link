"use client";

import { useEffect, useState } from "react";
import { useFolders } from "./FoldersProvider";
import { useLinks } from "./LinksProvider";
import type { LinkItem } from "@/lib/mock";

const fieldClass =
  "input-field rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-base font-normal text-[var(--text)]";
const labelClass =
  "flex flex-col gap-1.5 text-sm font-medium text-[var(--text)]";

export default function EditLinkModal({
  link,
  onClose,
}: {
  link: LinkItem;
  onClose: () => void;
}) {
  const { folders } = useFolders();
  const { updateLink } = useLinks();
  const [folder, setFolder] = useState(link.folderId ?? "");
  const [title, setTitle] = useState(link.title);
  const [description, setDescription] = useState(link.description);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const trimmedTitle = title.trim();

  // 폴더가 없거나 삭제된 링크는 '폴더 없음'으로 보여준다.
  const hasFolder = folders.some((f) => f.id === link.folderId);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedTitle || saving) return;
    setSaving(true);
    setError("");
    const saved = await updateLink(link.id, {
      folderId: folder || null,
      title: trimmedTitle,
      description: description.trim(),
    });
    if (saved) return onClose();
    setError("링크를 수정하지 못했습니다.");
    setSaving(false);
  };

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-link-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6"
      >
        <h2
          id="edit-link-title"
          className="text-xl font-semibold leading-snug text-[var(--text)]"
        >
          링크 수정
        </h2>
        <label className={labelClass}>
          폴더
          <select
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            className={fieldClass}
          >
            {!hasFolder && <option value="">폴더 없음</option>}
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          제목
          <input
            type="text"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          설명
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${fieldClass} resize-none`}
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-[var(--error)]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="item-hover rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)]"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={!trimmedTitle || saving}
            className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {saving ? "저장 중..." : "저장"}
          </button>
        </div>
      </form>
    </div>
  );
}
