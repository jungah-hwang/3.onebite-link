"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

// undefined: 확인 중, null: 로그아웃 상태
type UserId = string | null | undefined;

const UserContext = createContext<UserId>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userId, setUserId] = useState<UserId>(undefined);
  const previousRef = useRef<UserId>(undefined);

  useEffect(() => {
    // 다른 탭에서 로그인/로그아웃한 경우도 여기로 전달된다.
    const {
      data: { subscription },
    } = createClient().auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // 계정이 바뀌면 서버에서 그린 내용(이메일, 폴더 페이지)도 다시 불러온다.
  useEffect(() => {
    const previous = previousRef.current;
    previousRef.current = userId;
    if (previous !== undefined && previous !== userId) router.refresh();
  }, [userId, router]);

  return <UserContext.Provider value={userId}>{children}</UserContext.Provider>;
}

export const useUserId = () => useContext(UserContext);

// 사용자별 목록. 계정이 바뀌면 이전 사용자의 데이터는 즉시 빈 목록이 된다.
export function useUserList<T>(userId: UserId) {
  const [state, setState] = useState<{ userId: UserId; items: T[] }>({
    userId: undefined,
    items: [],
  });
  const latestRef = useRef(userId);

  useEffect(() => {
    latestRef.current = userId;
  }, [userId]);

  const setItems = useCallback(
    (update: (items: T[]) => T[]) => {
      // 계정이 바뀐 뒤에 도착한 이전 사용자의 응답은 버린다.
      if (latestRef.current !== userId) return;
      setState((prev) => ({
        userId,
        items: update(prev.userId === userId ? prev.items : []),
      }));
    },
    [userId],
  );

  const items = state.userId === userId ? state.items : [];
  return [items, setItems] as const;
}
