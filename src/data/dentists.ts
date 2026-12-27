export type Dentist = {
  slug: string;
  name: string;
  specialty: string;
  bio: string;
  credentials: string[];
  experienceYears: number;
};

export const dentists: Dentist[] = [
  {
    slug: "dr-karimi",
    name: "Dr. Daniel Karimi",
    specialty: "Specialist in dental implants and oral & maxillofacial surgery",
    bio: "With more than 12 years of experience in implant placement and advanced jaw surgery, Dr. Karimi focuses on delivering precise, minimally invasive treatment.",
    credentials: [
      "Doctor of Dental Surgery from King's College London",
      "Board certified in oral & maxillofacial surgery",
      "Member of the British Implantology Association",
    ],
    experienceYears: 12,
  },
  {
    slug: "dr-ahmadi",
    name: "Dr. Emily Ahmadi",
    specialty: "Orthodontist",
    bio: "Combining scientific precision with aesthetic results, Dr. Ahmadi treats the full range of dental and jaw irregularities using both fixed and invisible methods.",
    credentials: [
      "Doctor of Dental Surgery from Shahid Beheshti University",
      "Board certified in orthodontics",
      "Advanced training in clear aligners",
    ],
    experienceYears: 9,
  },
  {
    slug: "dr-hosseini",
    name: "Dr. James Hosseini",
    specialty: "General and pediatric dentist",
    bio: "With a calm, friendly manner, Dr. Hosseini has a particular focus on treating children and anxious patients, so that every visit is completely stress-free.",
    credentials: [
      "Doctor of Dental Surgery from the University of Isfahan",
      "Postgraduate training in pediatric dentistry",
      "Certified in patient anxiety management",
    ],
    experienceYears: 7,
  },
];

export function getDentistBySlug(slug: string) {
  return dentists.find((d) => d.slug === slug);
}
