import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/supabase/status";
import LogoutButton from "@/components/admin/LogoutButton";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminNotificationBell from "@/components/admin/AdminNotificationBell";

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

  if (!isAdminEmail(user.email)) {
    redirect("/admin/login?error=forbidden");
  }

  // Initial fetch of bookings awaiting review
  let pendingBookings: {
    id: string;
    name?: string;
    patient_name?: string;
    service_slug?: string;
    service_type?: string;
    phone?: string;
    status?: string;
    created_at: string;
  }[] = [];
  try {
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false });
    pendingBookings = data ?? [];
  } catch {
    pendingBookings = [];
  }

  const bellKey = pendingBookings
    .map((booking) => `${booking.id}:${booking.status ?? ""}`)
    .join("|");

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface md:flex-row">
      <AdminSidebar />

      <div className="flex flex-1 flex-col">
        <header className="border-b border-brand-border bg-white">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="font-bold text-brand-navy-900">
              Clinic admin panel
            </span>

            <div className="flex items-center gap-4">
              {/* Real-time notification bell */}
              <AdminNotificationBell
                key={bellKey}
                initialBookings={pendingBookings}
              />

              <LogoutButton />
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
