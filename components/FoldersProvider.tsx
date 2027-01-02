"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Folder } from "@/lib/mock";
import { createClient } from "@/utils/supabase/client";
import { useUserId, useUserList } from "./UserProvider";

type FoldersContextValue = {
  folders: Folder[];
  isAdding: boolean;
  addFolder: (name: string) => Promise<boolean>;
  removeFolder: (id: string) => Promise<boolean>;
  renameFolder: (id: string, name: string) => Promise<boolean>;
};

const FoldersContext = createContext<FoldersContextValue | null>(null);

const toFolder = (row: { id: number; name: string }): Folder => ({
  id: String(row.id),
  name: row.name,
  count: 0,
});

export function FoldersProvider({ children }: { children: React.ReactNode }) {
  const userId = useUserId();
  const [folders, setFolders] = useUserList<Folder>(userId);
  const [isAdding, setIsAdding] = useState(false);
  // state는 다음 렌더에야 반영되므로, 연속 호출은 ref로 즉시 막는다.
  const addingRef = useRef(false);

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      const { data, error } = await createClient()
        .from("folders")
        .select("id, name")
        .eq("user_id", userId)
        .order("created_at")
        .order("id");
      if (error) return console.error("폴더를 불러오지 못했습니다.", error);

      const loaded = data.map(toFolder);
      // 불러오는 동안 추가된 폴더가 있으면 뒤에 유지한다.
      setFolders((prev) => [
        ...loaded,
        ...prev.filter((p) => !loaded.some((f) => f.id === p.id)),
      ]);
    };
    load();
  }, [userId, setFolders]);

  const addFolder = async (name: string) => {
    if (addingRef.current) return false;
    addingRef.current = true;
    setIsAdding(true);
    try {
      const { data, error } = await createClient()
        .from("folders")
        .insert({ name })
        .select("id, name")
        .single();
      if (error) {
        console.error("폴더를 추가하지 못했습니다.", error);
        return false;
      }
      const added = toFolder(data);
      setFolders((prev) =>
        prev.some((f) => f.id === added.id) ? prev : [...prev, added],
      );
      return true;
    } finally {
      addingRef.current = false;
      setIsAdding(false);
    }
  };

  const removeFolder = async (id: string) => {
    const { error } = await createClient()
      .from("folders")
      .delete()
      .eq("id", Number(id))
      .select("id")
      .single();
    if (error) {
      console.error("폴더를 삭제하지 못했습니다.", error);
      return false;
    }
    setFolders((prev) => prev.filter((folder) => folder.id !== id));
    return true;
  };

  const renameFolder = async (id: string, name: string) => {
    // single()은 수정된 행이 없을 때도 error를 돌려준다.
    const { error } = await createClient()
      .from("folders")
      .update({ name })
      .eq("id", Number(id))
      .select("id")
      .single();
    if (error) {
      console.error("폴더 이름을 수정하지 못했습니다.", error);
      return false;
    }
    setFolders((prev) =>
      prev.map((folder) => (folder.id === id ? { ...folder, name } : folder)),
    );
    return true;
  };

  return (
    <FoldersContext.Provider
      value={{ folders, isAdding, addFolder, removeFolder, renameFolder }}
    >
      {children}
    </FoldersContext.Provider>
  );
}

export function useFolders() {
  const ctx = useContext(FoldersContext);
  if (!ctx) throw new Error("useFolders must be used within FoldersProvider");
  return ctx;
}
