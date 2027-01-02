import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 소셜 로그인 후 돌아오는 곳. code를 세션으로 바꾼 뒤 인덱스 페이지로 보낸다.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect("/");
    console.error("소셜 로그인에 실패했습니다.", error);
  }

  // 사용자가 동의를 취소한 경우에도 code 없이 돌아온다.
  redirect("/login?error=oauth");
}
