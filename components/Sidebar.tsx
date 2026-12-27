import AllButton from "./AllButton";
import FolderList from "./FolderList";
import type { Folder } from "@/lib/mock";

export default function Sidebar({
  folders,
  totalCount,
}: {
  folders: Folder[];
  totalCount: number;
}) {
  return (
    <aside className="flex w-56 shrink-0 flex-col gap-4 border-r border-foreground/10 p-4">
      <AllButton count={totalCount} active />
      <FolderList folders={folders} />
    </aside>
  );
}
