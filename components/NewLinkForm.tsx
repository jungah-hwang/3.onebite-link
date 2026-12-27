import FolderSelect from "./FolderSelect";
import LinkInput from "./LinkInput";
import type { Folder } from "@/lib/mock";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    <section className="flex-1 p-6">
      <form className="flex max-w-md flex-col gap-4">
        <h2 className="text-xl font-bold">새 링크 추가</h2>
        <LinkInput />
        <FolderSelect folders={folders} />
        <button
          type="button"
          className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-all hover:opacity-80 active:scale-95"
        >
          저장
        </button>
      </form>
    </section>
  );
}
