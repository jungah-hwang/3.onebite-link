import { cookies } from "next/headers";
import { Suspense } from "react";
import AppLayout from "@/components/AppLayout";
import LinkGrid from "@/components/LinkGrid";
import LogoutButton from "@/components/LogoutButton";
import { createClient } from "@/utils/supabase/server";

async function AccountEmail() {
  const supabase = createClient(await cookies());
  const { data } = await supabase.auth.getClaims();

  return (
    <span className="truncate text-sm text-[var(--text-sub)]">
      {data?.claims.email}
    </span>
  );
}

export default function Home() {
  return (
    <AppLayout>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-end gap-3 px-8 pt-4">
          <Suspense>
            <AccountEmail />
          </Suspense>
          <LogoutButton />
        </div>
        <LinkGrid />
      </div>
    </AppLayout>
  );
}
