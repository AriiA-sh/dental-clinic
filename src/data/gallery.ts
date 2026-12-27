export type GallerySeedItem = {
  id: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
  beforeImageUrl: string;
  afterImageUrl: string;
};

export const galleryItems: GallerySeedItem[] = [
  {
    id: "g1",
    title: "Correcting the shape of the front teeth",
    serviceSlug: "veneer",
    serviceLabel: "Dental veneers",
    beforeImageUrl: "/images/gallery/front-teeth-before.webp",
    afterImageUrl: "/images/gallery/front-teeth-after.webp",
  },
  {
    id: "g2",
    title: "Orthodontic treatment for severe crowding",
    serviceSlug: "orthodontics",
    serviceLabel: "Orthodontics",
    beforeImageUrl: "/images/gallery/crowding-before.webp",
    afterImageUrl: "/images/gallery/crowding-after.webp",
  },
  {
    id: "g3",
    title: "Complete smile makeover",
    serviceSlug: "composite",
    serviceLabel: "Dental composite",
    beforeImageUrl: "/images/gallery/makeover-before.webp",
    afterImageUrl: "/images/gallery/makeover-after.webp",
  },
  {
    id: "g4",
    title: "Professional teeth whitening",
    serviceSlug: "whitening",
    serviceLabel: "Teeth whitening",
    beforeImageUrl: "/images/gallery/whitening-before.webp",
    afterImageUrl: "/images/gallery/whitening-after.webp",
  },
  {
    id: "g5",
    title: "Replacing a missing tooth",
    serviceSlug: "implant",
    serviceLabel: "Dental implants",
    beforeImageUrl: "/images/gallery/missing-tooth-before.webp",
    afterImageUrl: "/images/gallery/missing-tooth-after.webp",
  },
  {
    id: "g6",
    title: "Treating a child's cavity",
    serviceSlug: "pediatric",
    serviceLabel: "Pediatric dentistry",
    beforeImageUrl: "/images/gallery/cavity-before.webp",
    afterImageUrl: "/images/gallery/cavity-after.webp",
  },
];

export const galleryFilters = [
  { slug: "all", label: "All" },
  { slug: "implant", label: "Dental implants" },
  { slug: "orthodontics", label: "Orthodontics" },
  { slug: "veneer", label: "Dental veneers" },
  { slug: "whitening", label: "Teeth whitening" },
  { slug: "composite", label: "Dental composite" },
  { slug: "pediatric", label: "Pediatric dentistry" },
];
