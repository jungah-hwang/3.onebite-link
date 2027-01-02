"use client";

import { createContext, useContext, useEffect } from "react";
import type { LinkItem } from "@/lib/mock";
import { createClient } from "@/utils/supabase/client";
import { useUserId, useUserList } from "./UserProvider";

type LinksContextValue = {
  links: LinkItem[];
  addLink: (link: Omit<LinkItem, "id">) => Promise<boolean>;
  removeLink: (id: string) => Promise<boolean>;
  updateLink: (
    id: string,
    changes: Pick<LinkItem, "folderId" | "title" | "description">,
  ) => Promise<boolean>;
};

const LinksContext = createContext<LinksContextValue | null>(null);

const COLUMNS = "id, url, title, description, thumbnail_url, folder_id";

const toLink = (row: {
  id: number;
  url: string;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
  folder_id: number | null;
}): LinkItem => ({
  id: String(row.id),
  url: row.url,
  title: row.title ?? row.url,
  description: row.description ?? "",
  thumbnail: row.thumbnail_url ?? undefined,
  folderId: row.folder_id === null ? null : String(row.folder_id),
});

export function LinksProvider({ children }: { children: React.ReactNode }) {
  const userId = useUserId();
  const [links, setLinks] = useUserList<LinkItem>(userId);

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      const { data, error } = await createClient()
        .from("links")
        .select(COLUMNS)
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false });
      if (error) return console.error("링크를 불러오지 못했습니다.", error);

      const loaded = data.map(toLink);
      // 불러오는 동안 추가된 링크가 있으면 앞에 유지한다.
      setLinks((prev) => [
        ...prev.filter((p) => !loaded.some((l) => l.id === p.id)),
        ...loaded,
      ]);
    };
    load();
  }, [userId, setLinks]);

  const addLink = async (link: Omit<LinkItem, "id">) => {
    const { data, error } = await createClient()
      .from("links")
      .insert({
        url: link.url,
        title: link.title,
        description: link.description,
        thumbnail_url: link.thumbnail ?? null,
        folder_id: link.folderId === null ? null : Number(link.folderId),
      })
      .select(COLUMNS)
      .single();
    if (error) {
      console.error("링크를 저장하지 못했습니다.", error);
      return false;
    }
    const added = toLink(data);
    setLinks((prev) =>
      prev.some((l) => l.id === added.id) ? prev : [added, ...prev],
    );
    return true;
  };

  const removeLink = async (id: string) => {
    const { error } = await createClient()
      .from("links")
      .delete()
      .eq("id", Number(id))
      .select("id")
      .single();
    if (error) {
      console.error("링크를 삭제하지 못했습니다.", error);
      return false;
    }
    setLinks((prev) => prev.filter((link) => link.id !== id));
    return true;
  };

  const updateLink = async (
    id: string,
    changes: Pick<LinkItem, "folderId" | "title" | "description">,
  ) => {
    const { folderId, title, description } = changes;
    const { error } = await createClient()
      .from("links")
      .update({
        folder_id: folderId === null ? null : Number(folderId),
        title,
        description,
      })
      .eq("id", Number(id))
      .select("id")
      .single();
    if (error) {
      console.error("링크를 수정하지 못했습니다.", error);
      return false;
    }
    setLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, ...changes } : link)),
    );
    return true;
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
