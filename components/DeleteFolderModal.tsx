"use client";

import { useEffect, useState } from "react";
import type { Folder } from "@/lib/mock";

export default function DeleteFolderModal({
  folder,
  onConfirm,
  onClose,
}: {
  folder: Folder;
  onConfirm: () => Promise<boolean>;
  onClose: () => void;
}) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // 성공하면 폴더 항목과 함께 모달도 사라지므로 실패한 경우만 처리한다.
  const handleConfirm = async () => {
    setDeleting(true);
    setError("");
    if (await onConfirm()) return;
    setError("폴더를 삭제하지 못했습니다.");
    setDeleting(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-folder-title"
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6"
      >
        <h2
          id="delete-folder-title"
          className="text-xl font-semibold leading-snug text-[var(--text)]"
        >
          폴더 삭제
        </h2>
        <p className="text-sm text-[var(--text)]">
          &lsquo;{folder.name}&rsquo; 폴더를 정말 삭제할까요?
        </p>
        {error && (
          <p role="alert" className="text-sm text-[var(--error)]">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="item-hover rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)]"
          >
            취소
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={deleting}
            className="rounded-md bg-[var(--error)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            {deleting ? "삭제 중..." : "삭제"}
          </button>
        </div>
      </div>
    </div>
  );
}
