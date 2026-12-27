import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import ServicesAdminList from "@/components/admin/ServicesAdminList";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("id, slug, title, short_description")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          Manage services
        </h1>
        <Link
          href="/admin/services/new"
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
        >
          <Plus size={18} />
          Add service
        </Link>
      </div>

      <ServicesAdminList services={services ?? []} />
    </div>
  );
}