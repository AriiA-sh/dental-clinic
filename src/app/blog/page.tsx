import { createClient } from "@/lib/supabase/server";
import BlogCard from "@/components/BlogCard";

export const metadata = {
  title: "مجله سلامت | کلینیک دندان‌پزشکی",
  description: "مقالات آموزشی درباره سلامت دهان و دندان",
};

export default async function BlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          مجله سلامت
        </h1>
        <p className="mt-3 text-brand-navy-700">
          مقالات آموزشی درباره سلامت دهان و دندان
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(posts ?? []).map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}