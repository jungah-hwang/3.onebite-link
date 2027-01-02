"use client";

import AllButton from "./AllButton";
import FolderList from "./FolderList";
import { useFolders } from "./FoldersProvider";
import { useLinks } from "./LinksProvider";
import LogoutButton from "./LogoutButton";

export default function Sidebar() {
  const { folders } = useFolders();
  const { links } = useLinks();

  return (
    <aside className="sticky top-12 z-20 flex h-[calc(100dvh-3rem)] w-56 shrink-0 self-start overflow-y-auto flex-col gap-6 border-r border-[var(--border)] p-4">
      <AllButton count={links.length} active />
      <FolderList folders={folders} />
      <div className="mt-auto flex flex-col">
        <LogoutButton />
      </div>
    </aside>
  );
}
