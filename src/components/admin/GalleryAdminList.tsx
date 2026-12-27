"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type GalleryItem = {
  id: string;
  title: string;
  service_slug: string;
  before_image_url: string | null;
  after_image_url: string | null;
};

export default function GalleryAdminList({
  items,
}: {
  items: GalleryItem[];
}) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingId(id);
    const supabase = createClient();
    await supabase.from("gallery_items").delete().eq("id", id);
    setDeletingId(null);
    router.refresh();
  };

  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-brand-border bg-white p-8 text-center text-brand-navy-700">
        No gallery items have been added yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-4 rounded-2xl border border-brand-border bg-white p-5"
        >
          <div className="flex items-center gap-3">
            <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-purple-100">
              {item.after_image_url ? (
                <Image
                  src={item.after_image_url}
                  alt={item.title}
                  fill
                  sizes="56px"
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <ImageIcon size={20} className="text-brand-purple-400" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-brand-navy-900">{item.title}</h3>
              <p className="text-sm text-brand-navy-700">
                {item.service_slug}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/admin/gallery/${item.id}/edit`}
              className="flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-navy-700 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
              aria-label="Edit"
            >
              <Pencil size={16} />
            </Link>
            <button
              type="button"
              onClick={() => handleDelete(item.id, item.title)}
              disabled={deletingId === item.id}
              className="flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-navy-700 transition hover:border-red-400 hover:text-red-500 disabled:opacity-40"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
