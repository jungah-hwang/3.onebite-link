import { notFound } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import LinkGrid from "@/components/LinkGrid";
import { folders } from "@/lib/mock";

export default async function FolderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const folder = folders.find((f) => f.id === id);
  if (!folder) notFound();

  return (
    <AppLayout>
      <LinkGrid folderName={folder.name} />
    </AppLayout>
  );
}
