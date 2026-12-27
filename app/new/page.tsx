import AppLayout from "@/components/AppLayout";
import NewLinkForm from "@/components/NewLinkForm";
import { folders } from "@/lib/mock";

export default function NewPage() {
  return (
    <AppLayout>
      <NewLinkForm folders={folders} />
    </AppLayout>
  );
}
