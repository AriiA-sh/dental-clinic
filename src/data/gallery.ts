export type GalleryItem = {
  id: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "ایمپلنت دندان قدامی", serviceSlug: "implant", serviceLabel: "ایمپلنت دندان" },
  { id: "g2", title: "ایمپلنت چند واحدی", serviceSlug: "implant", serviceLabel: "ایمپلنت دندان" },
  { id: "g3", title: "اصلاح ردیف دندان‌ها", serviceSlug: "orthodontics", serviceLabel: "ارتودنسی" },
  { id: "g4", title: "ارتودنسی نامرئی", serviceSlug: "orthodontics", serviceLabel: "ارتودنسی" },
  { id: "g5", title: "لمینت دندان‌های جلو", serviceSlug: "veneer", serviceLabel: "لمینت دندان" },
  { id: "g6", title: "سفید کردن دندان", serviceSlug: "whitening", serviceLabel: "بلیچینگ دندان" },
  { id: "g7", title: "ترمیم کامپوزیت", serviceSlug: "composite", serviceLabel: "کامپوزیت دندان" },
];

export const galleryFilters = [
  { slug: "all", label: "همه" },
  { slug: "implant", label: "ایمپلنت دندان" },
  { slug: "orthodontics", label: "ارتودنسی" },
  { slug: "veneer", label: "لمینت دندان" },
  { slug: "whitening", label: "بلیچینگ دندان" },
  { slug: "composite", label: "کامپوزیت دندان" },
];