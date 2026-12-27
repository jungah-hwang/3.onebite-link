"use client";

import AllButton from "./AllButton";
import FolderList from "./FolderList";
import { useFolders } from "./FoldersProvider";

export default function Sidebar({ totalCount }: { totalCount: number }) {
  const { folders } = useFolders();

  return (
    <aside className="flex w-56 shrink-0 flex-col gap-6 border-r border-[var(--border)] p-4">
      <AllButton count={totalCount} active />
      <FolderList folders={folders} />
    </aside>
  );
}
