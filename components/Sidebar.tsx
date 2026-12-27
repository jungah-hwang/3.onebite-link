"use client";

import AllButton from "./AllButton";
import FolderList from "./FolderList";
import { useFolders } from "./FoldersProvider";
import { useLinks } from "./LinksProvider";

export default function Sidebar() {
  const { folders } = useFolders();
  const { links } = useLinks();

  return (
    <aside className="flex w-56 shrink-0 flex-col gap-6 border-r border-[var(--border)] p-4">
      <AllButton count={links.length} active />
      <FolderList folders={folders} />
    </aside>
  );
}
