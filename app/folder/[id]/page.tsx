import { notFound } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import LinkGrid from "@/components/LinkGrid";
import { folders, links } from "@/lib/mock";

export default async function FolderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const folder = folders.find((f) => f.id === id);
  if (!folder) notFound();

  const folderLinks = links.filter((link) => link.folder === folder.name);

  return (
    <AppLayout>
      <LinkGrid links={folderLinks} />
    </AppLayout>
  );
}
