import FolderItem from "./FolderItem";
import type { Folder } from "@/lib/mock";

export default function FolderList({ folders }: { folders: Folder[] }) {
  return (
    <nav aria-label="폴더">
      <h2 className="mb-2 px-3 text-[13px] font-semibold text-[var(--text-sub)]">
        폴더
      </h2>
      <ul className="flex flex-col gap-0.5">
        {folders.map((folder) => (
          <li key={folder.id}>
            <FolderItem folder={folder} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
