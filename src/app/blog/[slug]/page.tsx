import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { createStaticClient } from "@/lib/supabase/static";

export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data: posts } = await supabase.from("blog_posts").select("slug");
  return (posts ?? []).map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-4 py-16">
      <Link
        href="/blog"
        className="mb-6 flex items-center gap-1 text-sm text-brand-navy-700 hover:text-brand-purple-600"
      >
        <ArrowLeft size={16} className="rotate-180" />
        بازگشت به مجله سلامت
      </Link>

      <span className="mb-4 inline-block w-fit rounded-full bg-brand-purple-100 px-3 py-1 text-xs font-medium text-brand-purple-600">
        {post.category}
      </span>

      <h1 className="mb-4 text-2xl font-bold text-brand-navy-900 sm:text-3xl">
        {post.title}
      </h1>

      <div className="mb-8 flex items-center gap-4 text-sm text-brand-navy-700">
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          {post.published_at}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {post.read_time} مطالعه
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {post.content.map((paragraph: string, i: number) => (
          <p key={i} className="text-base leading-9 text-brand-navy-800">
            {paragraph}
          </p>
        ))}
      </div>

      <Link
        href="/booking"
        className="mt-10 flex w-full items-center justify-center rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-900"
      >
        رزرو مشاوره رایگان
      </Link>
    </article>
  );
}