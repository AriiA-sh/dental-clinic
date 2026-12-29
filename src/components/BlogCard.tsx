import Link from "next/link";
import { Clock, Newspaper } from "lucide-react";
type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  read_time: number;
  published_at: string;
};

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-row overflow-hidden rounded-2xl border border-brand-border bg-white transition hover:border-brand-purple-500 hover:shadow-lg sm:flex-col"
    >
      <div className="flex w-20 shrink-0 items-center justify-center bg-brand-purple-100 sm:aspect-video sm:w-full">
        <Newspaper className="size-7 text-brand-purple-400 sm:size-8" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4 sm:gap-2 sm:p-5">
        <span className="w-fit rounded-full bg-brand-purple-100 px-2.5 py-1 text-[11px] font-medium text-brand-purple-600 sm:px-3 sm:text-xs">
          {post.category}
        </span>

        <h2 className="text-[15px] font-bold leading-snug text-brand-navy-900 group-hover:text-brand-purple-600 sm:text-base">
          {post.title}
        </h2>

        <p className="line-clamp-2 text-[13px] leading-5 text-brand-navy-700 sm:line-clamp-none sm:text-sm sm:leading-7">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-1 text-xs text-brand-navy-700 sm:pt-3">
          <Clock size={14} />
          {post.read_time} min read
        </div>
      </div>
    </Link>
  );
}
