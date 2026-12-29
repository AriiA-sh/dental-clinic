"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { galleryFilters } from "@/data/gallery";

type GalleryItem = {
  id: string;
  title: string;
  service_slug: string;
  before_image_url: string | null;
  after_image_url: string | null;
};

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.service_slug === activeFilter);

  return (
    <div>
      <div className="no-scrollbar -mx-4 mb-8 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
        {galleryFilters.map((filter) => (
          <button
            key={filter.slug}
            type="button"
            onClick={() => setActiveFilter(filter.slug)}
            aria-pressed={activeFilter === filter.slug}
            className={`min-h-11 shrink-0 snap-start whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition active:scale-95 ${
              activeFilter === filter.slug
                ? "bg-brand-purple-600 text-white shadow-md shadow-brand-purple-600/20"
                : "bg-white text-brand-navy-700 hover:bg-brand-purple-100"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
      >
        {filteredItems.map((item) => (
          <motion.div
            layout
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="overflow-hidden rounded-2xl border border-brand-border bg-white"
          >
            <div className="grid grid-cols-2">
              <div className="relative aspect-square overflow-hidden bg-brand-purple-100">
                {item.before_image_url ? (
                  <Image
                    src={item.before_image_url}
                    alt={`${item.title} - Before`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 33vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <ImageIcon size={28} className="text-brand-purple-300" />
                  </div>
                )}
                <span className="absolute bottom-1.5 end-1.5 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white sm:bottom-2 sm:end-2 sm:text-xs">
                  Before
                </span>
              </div>
              <div className="relative aspect-square overflow-hidden bg-brand-purple-100">
                {item.after_image_url ? (
                  <Image
                    src={item.after_image_url}
                    alt={`${item.title} - After`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 33vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <ImageIcon size={28} className="text-brand-purple-300" />
                  </div>
                )}
                <span className="absolute bottom-1.5 start-1.5 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white sm:bottom-2 sm:start-2 sm:text-xs">
                  After
                </span>
              </div>
            </div>
            <div className="p-3.5 sm:p-4">
              <h3 className="text-sm font-medium leading-snug text-brand-navy-900 sm:text-base">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredItems.length === 0 && (
        <p className="py-10 text-center text-brand-navy-700">
          No items found in this category.
        </p>
      )}
    </div>
  );
}
