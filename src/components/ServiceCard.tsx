import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";

type ServiceCardProps = {
  slug: string;
  title: string;
  description: string;
  hasImage: boolean;
};

export default function ServiceCard({
  slug,
  title,
  description,
  hasImage,
}: ServiceCardProps) {
  return (
    <Link
      href={`/services/${slug}`}
      className="group flex flex-row overflow-hidden rounded-2xl border border-brand-border bg-white transition hover:border-brand-purple-500 hover:shadow-lg sm:flex-col"
    >
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden bg-brand-purple-100 min-[400px]:w-32 sm:aspect-[4/3] sm:w-full">
        {hasImage ? (
          <Image
            src={`/images/services/${slug}.webp`}
            alt={title}
            fill
            sizes="(max-width: 639px) 128px, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageOff size={28} className="text-brand-purple-300" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4 sm:gap-2 sm:p-5">
        <h2 className="text-[15px] font-bold leading-snug text-brand-navy-900 group-hover:text-brand-purple-600 sm:text-base">
          {title}
        </h2>
        <p className="line-clamp-2 text-[13px] leading-5 text-brand-navy-700 sm:line-clamp-none sm:text-sm sm:leading-7">
          {description}
        </p>
        <span className="mt-auto flex items-center gap-1 pt-1 text-[13px] font-medium text-brand-purple-600 sm:pt-2 sm:text-sm">
          Learn more
          <ArrowRight
            size={14}
            className="transition group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
