"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { galleryItems, galleryFilters } from "@/data/gallery";

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.serviceSlug === activeFilter);

  return (
    <div>
      {/* دکمه‌های فیلتر */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {galleryFilters.map((filter) => (
          <button
            key={filter.slug}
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

      {/* گرید نتایج */}
      <motion.div
        layout
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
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
            <div className="flex aspect-video items-center justify-center bg-brand-purple-100">
              <ImageIcon size={32} className="text-brand-purple-400" />
            </div>
            <div className="p-4">
              <h3 className="font-medium text-brand-navy-900">
                {item.title}
              </h3>
              <span className="text-xs text-brand-purple-600">
                {item.serviceLabel}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredItems.length === 0 && (
        <p className="py-10 text-center text-brand-navy-700">
          موردی برای این دسته یافت نشد.
        </p>
      )}
    </div>
  );
}