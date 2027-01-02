"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import EditFolderModal from "./EditFolderModal";
import DeleteFolderModal from "./DeleteFolderModal";
import { useFolders } from "./FoldersProvider";
import { useLinks } from "./LinksProvider";
import type { Folder } from "@/lib/mock";

export default function FolderItem({ folder }: { folder: Folder }) {
  const { removeFolder } = useFolders();
  const { links } = useLinks();
  const count = links.filter((l) => l.folderId === folder.id).length;
  const pathname = usePathname();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);

  const handleDelete = async () => {
    if (!(await removeFolder(folder.id))) return false;
    if (pathname === `/folder/${folder.id}`) router.push("/");
    return true;
  };

  return (
    <div className="group item-hover flex items-center rounded-md">
      <Link
        href={`/folder/${folder.id}`}
        className="flex min-w-0 flex-1 items-center justify-between rounded-md px-3 py-1.5 text-sm text-[var(--text)]"
      >
        <span className="truncate">📁 {folder.name}</span>
        <span className="text-[13px] text-[var(--text-sub)]">{count}</span>
      </Link>
      <button
        type="button"
        aria-label={`${folder.name} 폴더 수정`}
        onClick={() => setEditing(true)}
        className="shrink-0 rounded p-1 text-[var(--text-sub)] opacity-0 transition-opacity hover:text-[var(--accent)] focus-visible:opacity-100 group-hover:opacity-100"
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
        aria-label={`${folder.name} 폴더 삭제`}
        onClick={() => setConfirming(true)}
        className="mr-1 shrink-0 rounded p-1 text-[var(--text-sub)] opacity-0 transition-opacity hover:text-[var(--error)] focus-visible:opacity-100 group-hover:opacity-100"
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
      {editing && (
        <EditFolderModal folder={folder} onClose={() => setEditing(false)} />
      )}
      {confirming && (
        <DeleteFolderModal
          folder={folder}
          onConfirm={handleDelete}
          onClose={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
