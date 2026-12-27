"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ImageUploader from "@/components/admin/ImageUploader";

type DentistFormData = {
  id?: string;
  slug: string;
  name: string;
  specialty: string;
  bio: string;
  credentials: string[];
  experience_years: number;
  photo_url: string;
};

const emptyDentist: DentistFormData = {
  slug: "",
  name: "",
  specialty: "",
  bio: "",
  credentials: [""],
  experience_years: 0,
  photo_url: "",
};

export default function DentistForm({
  initialData,
}: {
  initialData?: DentistFormData;
}) {
  const router = useRouter();
  const [data, setData] = useState<DentistFormData>(
    initialData ?? emptyDentist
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
      slug: data.slug,
      name: data.name,
      specialty: data.specialty,
      bio: data.bio,
      credentials: data.credentials.filter((c) => c.trim() !== ""),
      experience_years: data.experience_years,
      photo_url: data.photo_url,
    };

    const result = isEditing
      ? await supabase.from("dentists").update(payload).eq("id", data.id)
      : await supabase.from("dentists").insert(payload);

    setSaving(false);

    if (result.error) {
      setError("Something went wrong: " + result.error.message);
      return;
    }

    router.push("/admin/dentists");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Profile photo</h2>
        <ImageUploader
          bucket="dentist-photos"
          value={data.photo_url}
          onChange={(url) => setData({ ...data, photo_url: url })}
        />
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Basic information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
              Full name
            </label>
            <input
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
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
              placeholder="dr-karimi"
              className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Specialty
          </label>
          <input
            value={data.specialty}
            onChange={(e) => setData({ ...data, specialty: e.target.value })}
            required
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Biography
          </label>
          <textarea
            value={data.bio}
            onChange={(e) => setData({ ...data, bio: e.target.value })}
            required
            rows={4}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-brand-navy-800">
            Years of experience
          </label>
          <input
            type="number"
            value={data.experience_years}
            onChange={(e) =>
              setData({ ...data, experience_years: Number(e.target.value) })
            }
            min={0}
            className="w-full rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-6">
        <h2 className="mb-4 font-bold text-brand-navy-900">Credentials & courses</h2>
        <div className="flex flex-col gap-2">
          {data.credentials.map((credential, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={credential}
                onChange={(e) => {
                  const updated = [...data.credentials];
                  updated[i] = e.target.value;
                  setData({ ...data, credentials: updated });
                }}
                className="flex-1 rounded-xl border border-brand-border px-4 py-2.5 text-sm outline-none focus:border-brand-purple-500"
              />
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    credentials: data.credentials.filter(
                      (_, idx) => idx !== i
                    ),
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
              setData({ ...data, credentials: [...data.credentials, ""] })
            }
            className="flex items-center gap-1.5 self-start text-sm font-medium text-brand-purple-600 hover:underline"
          >
            <Plus size={16} />
            Add credential
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="self-start rounded-full bg-brand-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900 disabled:opacity-50"
      >
        {saving
          ? "Saving..."
          : isEditing
          ? "Save changes"
          : "Add dentist"}
      </button>
    </form>
  );
}