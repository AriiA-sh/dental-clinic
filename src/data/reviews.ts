export type ReviewSeed = {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  is_approved: boolean;
  created_at: string;
};

export const reviews: ReviewSeed[] = [
  {
    id: "review-1",
    patient_name: "Sarah Mitchell",
    rating: 5,
    comment:
      "I was genuinely nervous about my implant, but the team explained every step and the whole procedure was much easier than I expected. The result looks completely natural.",
    treatment_type: "Dental implants",
    is_approved: true,
    created_at: "2026-02-18T10:15:00.000Z",
  },
  {
    id: "review-2",
    patient_name: "Daniel Foster",
    rating: 5,
    comment:
      "Booked online on a Sunday evening and had a consultation the same week. Clear pricing, no pressure, and my aligner treatment is going really well.",
    treatment_type: "Orthodontics",
    is_approved: true,
    created_at: "2026-01-29T14:40:00.000Z",
  },
  {
    id: "review-3",
    patient_name: "Priya Nair",
    rating: 5,
    comment:
      "My daughter used to be terrified of the dentist. The pediatric team was patient and friendly, and now she actually looks forward to her check-ups.",
    treatment_type: "Pediatric dentistry",
    is_approved: true,
    created_at: "2026-01-12T09:05:00.000Z",
  },
  {
    id: "review-4",
    patient_name: "James Whitfield",
    rating: 5,
    comment:
      "The root canal was painless from start to finish and the follow-up care was excellent. I would happily recommend Bright Smile to anyone.",
    treatment_type: "Root canal & restorative care",
    is_approved: true,
    created_at: "2025-12-06T16:20:00.000Z",
  },
  {
    id: "review-5",
    patient_name: "Elena Rossi",
    rating: 5,
    comment:
      "I had veneers on my front teeth and the smile design process was so thorough. They matched the shade perfectly and I couldn't be happier with the result.",
    treatment_type: "Ceramic veneers",
    is_approved: true,
    created_at: "2025-11-21T11:30:00.000Z",
  },
  {
    id: "review-6",
    patient_name: "Omar Haddad",
    rating: 4,
    comment:
      "Professional whitening gave me a noticeably brighter smile in a single visit. The clinic is spotless and the staff are very welcoming.",
    treatment_type: "Teeth cleaning & whitening",
    is_approved: true,
    created_at: "2025-10-14T13:50:00.000Z",
  },
];
