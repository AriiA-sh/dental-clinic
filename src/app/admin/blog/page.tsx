import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import BlogAdminList from "@/components/admin/BlogAdminList";

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("id, slug, title, category")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-navy-900">
          مدیریت مجله سلامت
        </h1>
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
        >
          <Plus size={18} />
          افزودن مقاله
        </Link>
      </div>

      <BlogAdminList posts={posts ?? []} />
    </div>
  );
}