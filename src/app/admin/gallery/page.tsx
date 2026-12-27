import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import GalleryAdminList from "@/components/admin/GalleryAdminList";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("gallery_items")
    .select("id, title, service_slug, before_image_url, after_image_url")
    .order("sort_order", { ascending: true });

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          Manage smile gallery
        </h1>
        <Link
          href="/admin/gallery/new"
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
        >
          <Plus size={18} />
          Add gallery item
        </Link>
      </div>

      <GalleryAdminList items={items ?? []} />
    </div>
  );
}