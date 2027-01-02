import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache, Suspense } from "react";
import AppLayout from "@/components/AppLayout";
import LinkGrid from "@/components/LinkGrid";
import { createClient } from "@/utils/supabase/server";

type Props = { params: Promise<{ id: string }> };

// 메타데이터와 화면이 같은 조회 결과를 함께 쓴다.
const getFolder = cache(async (id: string) => {
  if (!/^\d+$/.test(id)) return null;

  const supabase = createClient(await cookies());
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect("/login");
  const { data: folder, error } = await supabase
    .from("folders")
    .select("id, name")
    .eq("id", id)
    .eq("user_id", auth.claims.sub)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return folder;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const folder = await getFolder((await params).id);
  if (!folder) return { title: "폴더" };

  return {
    title: folder.name,
    description: `'${folder.name}' 폴더에 저장한 링크 모음입니다.`,
  };
}

async function FolderLinks({ params }: Props) {
  const folder = await getFolder((await params).id);
  if (!folder) notFound();

  return <LinkGrid folderId={String(folder.id)} />;
}

export default function FolderPage({ params }: Props) {
  return (
    <AppLayout>
      <Suspense fallback={<p className="flex-1 p-8">불러오는 중...</p>}>
        <FolderLinks params={params} />
      </Suspense>
    </AppLayout>
  );
}
