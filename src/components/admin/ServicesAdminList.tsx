"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Service = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
};

export default function ServicesAdminList({
  services,
}: {
  services: Service[];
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
    await supabase.from("services").delete().eq("id", id);
    setDeletingId(null);
    router.refresh();
  };

  if (services.length === 0) {
    return (
      <p className="rounded-2xl border border-brand-border bg-white p-8 text-center text-brand-navy-700">
        No services have been added yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {services.map((service) => (
        <div
          key={service.id}
          className="flex items-center justify-between gap-4 rounded-2xl border border-brand-border bg-white p-5"
        >
          <div>
            <h3 className="font-bold text-brand-navy-900">
              {service.title}
            </h3>
            <p className="text-sm text-brand-navy-700">
              {service.short_description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/admin/services/${service.id}/edit`}
              className="flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-navy-700 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
              aria-label="Edit"
            >
              <Pencil size={16} />
            </Link>
            <button
              onClick={() => handleDelete(service.id, service.title)}
              disabled={deletingId === service.id}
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