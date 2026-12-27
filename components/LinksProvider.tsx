"use client";

import { createContext, useContext, useState } from "react";
import { links as initialLinks, type LinkItem } from "@/lib/mock";

type LinksContextValue = {
  links: LinkItem[];
  addLink: (link: Omit<LinkItem, "id">) => void;
  removeLink: (id: string) => void;
  updateLink: (
    id: string,
    changes: Pick<LinkItem, "folder" | "title" | "description">,
  ) => void;
};

const LinksContext = createContext<LinksContextValue | null>(null);

export function LinksProvider({ children }: { children: React.ReactNode }) {
  const [links, setLinks] = useState<LinkItem[]>(initialLinks);

  const addLink = (link: Omit<LinkItem, "id">) => {
    setLinks((prev) => [{ ...link, id: crypto.randomUUID() }, ...prev]);
  };

  const removeLink = (id: string) => {
    setLinks((prev) => prev.filter((link) => link.id !== id));
  };

  const updateLink = (
    id: string,
    changes: Pick<LinkItem, "folder" | "title" | "description">,
  ) => {
    setLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, ...changes } : link)),
    );
  };

  return (
    <LinksContext.Provider
      value={{ links, addLink, removeLink, updateLink }}
    >
      {children}
    </LinksContext.Provider>
  );
}

export function useLinks() {
  const ctx = useContext(LinksContext);
  if (!ctx) throw new Error("useLinks must be used within LinksProvider");
  return ctx;
}
