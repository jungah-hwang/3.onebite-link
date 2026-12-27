import Link from "next/link";
import type { Folder } from "@/lib/mock";

export default function FolderItem({ folder }: { folder: Folder }) {
  return (
    <Link
      href={`/folder/${folder.id}`}
      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-foreground/5"
    >
      <span>📁 {folder.name}</span>
      <span className="text-foreground/50">{folder.count}</span>
    </Link>
  );
}
