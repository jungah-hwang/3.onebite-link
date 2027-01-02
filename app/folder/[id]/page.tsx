import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppLayout from "@/components/AppLayout";
import LinkGrid from "@/components/LinkGrid";
import { createClient } from "@/utils/supabase/server";

async function FolderLinks({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const supabase = createClient(await cookies());
  const { data: folder, error } = await supabase
    .from("folders")
    .select("id")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!folder) notFound();

  return <LinkGrid folderId={String(folder.id)} />;
}

export default function FolderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AppLayout>
      <Suspense fallback={<p className="flex-1 p-8">불러오는 중...</p>}>
        <FolderLinks params={params} />
      </Suspense>
    </AppLayout>
  );
}
