export const revalidate = 60;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";
import { formatDisplayDate } from "@/lib/date";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article not found | Bright Smile Dental Clinic" };
  }

  const title = `${post.title} | Bright Smile Dental Clinic`;
  return {
    title,
    description: post.excerpt,
    openGraph: {
      title,
      description: post.excerpt,
      images: ["/og.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-4 py-10 sm:py-16">
      <Link
        href="/blog"
        className="mb-5 inline-flex min-h-10 items-center gap-1.5 text-sm text-brand-navy-700 hover:text-brand-purple-600 sm:mb-6"
      >
        <ArrowLeft size={16} />
        Back to the health blog
      </Link>

      <span className="mb-4 inline-block w-fit rounded-full bg-brand-purple-100 px-3 py-1 text-xs font-medium text-brand-purple-600">
        {post.category}
      </span>

      <h1 className="mb-4 text-2xl font-bold leading-snug text-brand-navy-900 sm:text-3xl sm:leading-tight">
        {post.title}
      </h1>

      <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-brand-navy-700 sm:mb-8 sm:text-sm">
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          {formatDisplayDate(post.published_at)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {post.read_time} min read
        </span>
      </div>

      <div className="flex flex-col gap-5">
        {post.content.map((paragraph, i) => (
          <p
            key={i}
            className="text-[15px] leading-8 text-brand-navy-800 sm:text-base sm:leading-9"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <Link
        href="/booking"
        className="mt-9 flex min-h-12 w-full items-center justify-center rounded-full bg-brand-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900 sm:mt-10 sm:py-3"
      >
        Book a free consultation
      </Link>
    </article>
  );
}
