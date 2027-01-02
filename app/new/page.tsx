import type { Metadata } from "next";
import AppLayout from "@/components/AppLayout";
import NewLinkForm from "@/components/NewLinkForm";

export const metadata: Metadata = {
  title: "새 링크 추가",
  description: "링크를 저장하고 원하는 폴더에 정리하세요.",
};

export default function NewPage() {
  return (
    <AppLayout>
      <NewLinkForm />
    </AppLayout>
  );
}
