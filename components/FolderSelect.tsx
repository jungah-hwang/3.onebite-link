import type { Folder } from "@/lib/mock";

export default function FolderSelect({ folders }: { folders: Folder[] }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      폴더
      <select
        name="folder"
        defaultValue=""
        className="rounded-lg border border-foreground/20 bg-background px-3 py-2 font-normal"
      >
        <option value="" disabled>
          폴더를 선택하세요
        </option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>
    </label>
  );
}
