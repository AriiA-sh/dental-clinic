import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GalleryForm from "@/components/admin/GalleryForm";

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: item } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("id", id)
    .single();

  if (!item) {
    notFound();
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Edit gallery item
      </h1>
      <GalleryForm
        initialData={{
          id: item.id,
          title: item.title,
          service_slug: item.service_slug,
          before_image_url: item.before_image_url ?? "",
          after_image_url: item.after_image_url ?? "",
          sort_order: item.sort_order ?? 0,
        }}
      />
    </div>
  );
}
