import Header from "./Header";
import Sidebar from "./Sidebar";
import { links } from "@/lib/mock";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar totalCount={links.length} />
        {children}
      </div>
    </div>
  );
}
