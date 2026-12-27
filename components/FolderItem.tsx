import Link from "next/link";
import type { Folder } from "@/lib/mock";

export default function FolderItem({ folder }: { folder: Folder }) {
  return (
    <Link
      href={`/folder/${folder.id}`}
      className="item-hover flex w-full items-center justify-between rounded-md px-3 py-1.5 text-sm text-[var(--text)]"
    >
      <span>📁 {folder.name}</span>
      <span className="text-[13px] text-[var(--text-sub)]">{folder.count}</span>
    </Link>
  );
}
