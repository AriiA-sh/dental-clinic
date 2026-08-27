import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import DentistsAdminList from "@/components/admin/DentistsAdminList";

export default async function AdminDentistsPage() {
  const supabase = await createClient();
  const { data: dentists } = await supabase
    .from("dentists")
    .select("id, slug, name, specialty")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          مدیریت دندان‌پزشکان
        </h1>
        <Link
          href="/admin/dentists/new"
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
        >
          <Plus size={18} />
          افزودن دندان‌پزشک
        </Link>
      </div>

      <DentistsAdminList dentists={dentists ?? []} />
    </div>
  );
}