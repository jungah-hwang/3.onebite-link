"use client";

import { useState } from "react";
import DeleteLinkModal from "./DeleteLinkModal";
import EditLinkModal from "./EditLinkModal";
import { useFolders } from "./FoldersProvider";
import { useLinks } from "./LinksProvider";
import type { LinkItem } from "@/lib/mock";

export default function LinkCard({ link }: { link: LinkItem }) {
  const { removeLink } = useLinks();
  const { folders } = useFolders();
  const folder = folders.find((f) => f.id === link.folderId);
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);

  return (
    <div className="group relative">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex h-full flex-col gap-2 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)]"
      >
        {link.thumbnail && (
          // 외부 도메인 이미지라 next/image 대신 일반 img 사용
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={link.thumbnail}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="aspect-[1.91/1] w-full bg-[var(--hover-bg)] object-cover"
          />
        )}
        <div className="flex flex-col gap-2 p-4">
          {folder && (
            <span className="w-fit rounded bg-[var(--hover-bg)] px-2 py-0.5 text-[13px] text-[var(--text)]">
              {folder.name}
            </span>
          )}
          <h3 className="text-base font-semibold text-[var(--text)]">
            {link.title}
          </h3>
          <p className="text-sm leading-snug text-[var(--text-sub)]">
            {link.description}
          </p>
          <span className="truncate text-[13px] text-[var(--accent-text)]">
            {link.url}
          </span>
        </div>
      </a>
      <div className="absolute right-2 top-2 flex gap-1">
        <button
          type="button"
          aria-label={`${link.title} 링크 수정`}
          onClick={() => setEditing(true)}
          className="rounded-md border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text-sub)] opacity-0 transition-opacity hover:text-[var(--accent)] focus-visible:opacity-100 group-hover:opacity-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={`${link.title} 링크 삭제`}
          onClick={() => setConfirming(true)}
          className="rounded-md border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--text-sub)] opacity-0 transition-opacity hover:text-[var(--error)] focus-visible:opacity-100 group-hover:opacity-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
      {editing && (
        <EditLinkModal link={link} onClose={() => setEditing(false)} />
      )}
      {confirming && (
        <DeleteLinkModal
          link={link}
          onConfirm={() => removeLink(link.id)}
          onClose={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
