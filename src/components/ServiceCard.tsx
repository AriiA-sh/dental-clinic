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
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-white transition hover:border-brand-purple-500 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-purple-100">
        {hasImage ? (
          <Image
            src={`/images/services/${slug}.webp`}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageOff size={28} className="text-brand-purple-300" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="font-bold text-brand-navy-900 group-hover:text-brand-purple-600">
          {title}
        </h2>
        <p className="text-sm leading-7 text-brand-navy-700">{description}</p>
        <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-brand-purple-600">
          Learn more
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
