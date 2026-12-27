"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ImageUploader from "@/components/admin/ImageUploader";
import { galleryFilters } from "@/data/gallery";

type GalleryFormData = {
  id?: string;
  title: string;
  service_slug: string;
  before_image_url: string;
  after_image_url: string;
  sort_order: number;
};

const emptyItem: GalleryFormData = {
  title: "",
  service_slug: "",
  before_image_url: "",
  after_image_url: "",
  sort_order: 0,
};

const serviceOptions = galleryFilters.filter(
  (filter) => filter.slug !== "all"
);

export default function GalleryForm({
  initialData,
}: {
  initialData?: GalleryFormData;
}) {
  const router = useRouter();
  const [data, setData] = useState<GalleryFormData>(
    initialData ?? emptyItem
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = !!initialData?.id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const supabase = createClient();
    const payload = {
      title: data.title,
      service_slug: data.service_slug,
      before_image_url: data.before_image_url,
      after_image_url: data.after_image_url,
      sort_order: data.sort_order,
    };

    const result = isEditing
      ? await supabase.from("gallery_items").update(payload).eq("id", data.id)
      : await supabase.from("gallery_items").insert(payload);

    setSaving(false);

    if (result.error) {
      setError("Something went wrong: " + result.error.message);
      return;
    }

    router.push("/admin/gallery");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Before & after photos</h2>
        <div className="flex flex-wrap gap-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-navy-800">
              Before photo
            </label>
            <ImageUploader
              bucket="gallery-photos"
              value={data.before_image_url}
              onChange={(url) => setData({ ...data, before_image_url: url })}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-navy-800">
              After photo
            </label>
            <ImageUploader
              bucket="gallery-photos"
              value={data.after_image_url}
              onChange={(url) => setData({ ...data, after_image_url: url })}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="gallery-title"
              className="mb-1.5 block text-sm font-medium text-brand-navy-800"
            >
              Title
            </label>
            <input
              id="gallery-title"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              required
              placeholder="e.g. Anterior dental implant"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
          <div>
            <label
              htmlFor="gallery-service"
              className="mb-1.5 block text-sm font-medium text-brand-navy-800"
            >
              Related service
            </label>
            <select
              id="gallery-service"
              value={data.service_slug}
              onChange={(e) =>
                setData({ ...data, service_slug: e.target.value })
              }
              required
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            >
              <option value="">Select a service</option>
              {serviceOptions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="gallery-order"
              className="mb-1.5 block text-sm font-medium text-brand-navy-800"
            >
              Sort order
            </label>
            <input
              id="gallery-order"
              type="number"
              min={0}
              value={data.sort_order}
              onChange={(e) =>
                setData({ ...data, sort_order: Number(e.target.value) || 0 })
              }
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start rounded-full bg-brand-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
      >
        {saving ? "Saving..." : isEditing ? "Save changes" : "Add gallery item"}
      </button>
    </form>
  );
}
