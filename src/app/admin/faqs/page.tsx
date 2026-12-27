import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import FaqAdminList from "@/components/admin/FaqAdminList";

export default async function AdminFaqsPage() {
  const supabase = await createClient();
  const { data: faqs } = await supabase
    .from("faqs")
    .select("id, question, answer, sort_order")
    .order("sort_order", { ascending: true });

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          Manage frequently asked questions
        </h1>
        <Link
          href="/admin/faqs/new"
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
        >
          <Plus size={18} />
          Add question
        </Link>
      </div>

      <FaqAdminList faqs={faqs ?? []} />
    </div>
  );
}
