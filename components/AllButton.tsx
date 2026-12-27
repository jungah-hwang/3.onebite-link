import Link from "next/link";

export default function AllButton({
  count,
  active = false,
}: {
  count: number;
  active?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`item-hover flex w-full items-center justify-between rounded-md px-3 py-1.5 text-sm font-medium text-[var(--text)] ${
        active ? "bg-[var(--hover-bg)]" : ""
      }`}
    >
      <span>All</span>
      <span className="text-[13px] text-[var(--text-sub)]">{count}</span>
    </Link>
  );
}
