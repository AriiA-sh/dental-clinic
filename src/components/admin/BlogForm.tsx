"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type BlogFormData = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  read_time: number;
};

const emptyPost: BlogFormData = {
  slug: "",
  title: "",
  excerpt: "",
  content: [""],
  category: "",
  read_time: 4,
};

export default function BlogForm({
  initialData,
}: {
  initialData?: BlogFormData;
}) {
  const router = useRouter();
  const [data, setData] = useState<BlogFormData>(initialData ?? emptyPost);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = !!initialData?.id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const supabase = createClient();
    const payload = {
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content.filter((p) => p.trim() !== ""),
      category: data.category,
      read_time: Number(data.read_time) || 4,
    };

    const result = isEditing
      ? await supabase.from("blog_posts").update(payload).eq("id", data.id)
      : await supabase.from("blog_posts").insert(payload);

    setSaving(false);

    if (result.error) {
      setError("Something went wrong: " + result.error.message);
      return;
    }

    router.push("/admin/blog");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Basic information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Article title
            </label>
            <input
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              required
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Slug — English only
            </label>
            <input
              value={data.slug}
              onChange={(e) => setData({ ...data, slug: e.target.value })}
              required
              dir="ltr"
              placeholder="implant-cost-guide"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Category
            </label>
            <input
              value={data.category}
              onChange={(e) => setData({ ...data, category: e.target.value })}
              required
              placeholder="Implants"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Reading time
            </label>
            <input
              type="number"
              min={1}
              value={data.read_time}
              onChange={(e) =>
                setData({ ...data, read_time: Number(e.target.value) || 1 })
              }
              placeholder="4"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Short summary
          </label>
          <input
            value={data.excerpt}
            onChange={(e) => setData({ ...data, excerpt: e.target.value })}
            required
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Article content (paragraph by paragraph)</h2>
        <div className="flex flex-col gap-3">
          {data.content.map((paragraph, i) => (
            <div key={i} className="flex gap-2">
              <textarea
                value={paragraph}
                onChange={(e) => {
                  const updated = [...data.content];
                  updated[i] = e.target.value;
                  setData({ ...data, content: updated });
                }}
                rows={3}
                className="flex-1 rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
              />
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    content: data.content.filter((_, idx) => idx !== i),
                  })
                }
                className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-border text-brand-navy-700 hover:border-red-400 hover:text-red-500"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setData({ ...data, content: [...data.content, ""] })
            }
            className="flex items-center gap-1.5 self-start text-sm font-medium text-brand-purple-600 hover:underline"
          >
            <Plus size={16} />
            Add paragraph
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start rounded-full bg-brand-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
      >
        {saving ? "Saving..." : isEditing ? "Save changes" : "Add article"}
      </button>
    </form>
  );
}