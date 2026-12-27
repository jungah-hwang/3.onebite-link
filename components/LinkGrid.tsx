import LinkCard from "./LinkCard";
import type { LinkItem } from "@/lib/mock";

export default function LinkGrid({ links }: { links: LinkItem[] }) {
  return (
    <section className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(240px,1fr))] content-start gap-4 p-6">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </section>
  );
}
