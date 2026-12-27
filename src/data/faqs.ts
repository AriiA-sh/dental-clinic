export type FaqSeed = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
};

export const faqs: FaqSeed[] = [
  {
    id: "faq-1",
    question: "Is the initial consultation free?",
    answer:
      "Yes. Your first consultation and examination, including an assessment of your teeth and a recommended treatment plan, is completely free.",
    sortOrder: 1,
  },
  {
    id: "faq-2",
    question: "Do you offer payment plans?",
    answer:
      "Yes. For most treatments, especially dental implants and orthodontics, we offer payment plans that fit your circumstances.",
    sortOrder: 2,
  },
  {
    id: "faq-3",
    question: "How soon can I get an appointment?",
    answer:
      "You can usually be seen within the same week. For emergencies, we do our best to see you as quickly as possible.",
    sortOrder: 3,
  },
  {
    id: "faq-4",
    question: "Is the clinic suitable for children?",
    answer:
      "Yes. We have a dedicated pediatric dentistry unit with a friendly environment that keeps visits stress-free for children.",
    sortOrder: 4,
  },
  {
    id: "faq-5",
    question: "How long do dental implants last?",
    answer:
      "With good oral hygiene and regular check-ups, an implant can last for decades — many patients keep them for life. The crown on top usually needs replacing after 10 to 15 years.",
    sortOrder: 5,
  },
  {
    id: "faq-6",
    question: "Does teeth whitening damage the enamel?",
    answer:
      "When it is performed by a dentist at the recommended intervals, professional whitening does not harm the enamel. We check your teeth and gums first to make sure whitening is right for you.",
    sortOrder: 6,
  },
  {
    id: "faq-7",
    question: "Can I get treatment if I am nervous about the dentist?",
    answer:
      "Absolutely. We offer a calm environment, step-by-step explanations and sedation options for anxious patients or longer procedures, supervised by an anesthesiologist.",
    sortOrder: 7,
  },
  {
    id: "faq-8",
    question: "How do I reschedule or cancel an appointment?",
    answer:
      "Call the clinic or send us a message on WhatsApp at least 24 hours before your visit and we will find a new time that works for you.",
    sortOrder: 8,
  },
];
