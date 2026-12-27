import FolderSelect from "./FolderSelect";
import LinkInput from "./LinkInput";
import type { Folder } from "@/lib/mock";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    <section className="flex-1 p-8">
      <form className="flex max-w-md flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="text-xl font-semibold leading-snug text-[var(--text)]">
          새 링크 추가
        </h2>
        <LinkInput />
        <FolderSelect folders={folders} />
        <button
          type="button"
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white"
        >
          저장
        </button>
      </form>
    </section>
  );
}
