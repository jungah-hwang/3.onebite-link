import Link from "next/link";

export default function AuthCard({
  children,
  linkHref,
  linkText,
}: {
  children: React.ReactNode;
  linkHref: "/login" | "/signup";
  linkText: string;
}) {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <h1 className="text-center text-3xl font-bold leading-tight text-[var(--text)]">
          🔖 한입 링크
        </h1>
        <div className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-6">
          {children}
          <Link
            href={linkHref}
            className="self-center text-sm text-[var(--accent-text)] hover:underline"
          >
            {linkText}
          </Link>
        </div>
      </div>
    </main>
  );
}
