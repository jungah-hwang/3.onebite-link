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
      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        active ? "bg-foreground/10" : "hover:bg-foreground/5"
      }`}
    >
      <span>All</span>
      <span className="text-foreground/50">{count}</span>
    </Link>
  );
}
