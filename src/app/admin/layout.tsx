import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/admin/LogoutButton";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <div className="min-h-screen bg-brand-surface">{children}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface md:flex-row-reverse">
      <AdminSidebar />

      <div className="flex flex-1 flex-col">
        <header className="border-b border-brand-border bg-white">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="font-bold text-brand-navy-900">
              پنل مدیریت کلینیک
            </span>
            <LogoutButton />
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}