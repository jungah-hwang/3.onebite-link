"use client";

import LinkCard from "./LinkCard";
import { useLinks } from "./LinksProvider";

export default function LinkGrid({ folderId }: { folderId?: string }) {
  const { links } = useLinks();
  const visible = folderId
    ? links.filter((link) => link.folderId === folderId)
    : links;

  return (
    <section className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(240px,1fr))] content-start gap-4 p-8">
      {visible.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </section>
  );
}
