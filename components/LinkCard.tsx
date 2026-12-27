import type { LinkItem } from "@/lib/mock";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex flex-col gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
    >
      <span className="w-fit rounded bg-[var(--hover-bg)] px-2 py-0.5 text-[13px] text-[var(--text)]">
        {link.folder}
      </span>
      <h3 className="text-base font-semibold text-[var(--text)]">
        {link.title}
      </h3>
      <p className="text-sm leading-snug text-[var(--text-sub)]">
        {link.description}
      </p>
      <span className="truncate text-[13px] text-[var(--accent-text)]">
        {link.url}
      </span>
    </a>
  );
}
