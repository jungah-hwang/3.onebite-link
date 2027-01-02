import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 메일의 재설정 링크가 도착하는 곳. code를 세션으로 바꾼 뒤 재설정 페이지로 보낸다.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect("/reset-password");
    console.error("재설정 링크를 확인하지 못했습니다.", error);
  }

  redirect("/forgot-password?error=link");
}
