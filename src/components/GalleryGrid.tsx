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
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {galleryFilters.map((filter) => (
          <button
            key={filter.slug}
            type="button"
            onClick={() => setActiveFilter(filter.slug)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter.slug
                ? "bg-brand-purple-600 text-white"
                : "bg-white text-brand-navy-700 hover:bg-brand-purple-100"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <ImageIcon size={28} className="text-brand-purple-300" />
                  </div>
                )}
                <span className="absolute bottom-2 end-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
                  Before
                </span>
              </div>
              <div className="relative aspect-square overflow-hidden bg-brand-purple-100">
                {item.after_image_url ? (
                  <Image
                    src={item.after_image_url}
                    alt={`${item.title} - After`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <ImageIcon size={28} className="text-brand-purple-300" />
                  </div>
                )}
                <span className="absolute bottom-2 start-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
                  After
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-medium text-brand-navy-900">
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
