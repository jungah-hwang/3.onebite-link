import type { LinkItem } from "@/lib/mock";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-2 rounded-xl border border-foreground/10 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="w-fit rounded-full bg-foreground/10 px-2 py-0.5 text-xs">
        {link.folder}
      </span>
      <h3 className="font-semibold">{link.title}</h3>
      <p className="text-sm text-foreground/70">{link.description}</p>
      <span className="truncate text-xs text-foreground/50">{link.url}</span>
    </a>
  );
}
