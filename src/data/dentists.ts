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
    name: "دکتر سینا کریمی",
    specialty: "متخصص ایمپلنت و جراحی فک و صورت",
    bio: "با بیش از ۱۲ سال سابقه در زمینه ایمپلنت‌گذاری و جراحی‌های تخصصی فک، تمرکز اصلی ایشان بر ارائه درمان‌های دقیق و کم‌تهاجمی است.",
    credentials: [
      "دکترای دندان‌پزشکی از دانشگاه علوم پزشکی تهران",
      "بورد تخصصی جراحی فک و صورت",
      "عضو انجمن ایمپلنتولوژی ایران",
    ],
    experienceYears: 12,
  },
  {
    slug: "dr-ahmadi",
    name: "دکتر مریم احمدی",
    specialty: "متخصص ارتودنسی",
    bio: "علاقه‌مند به ترکیب دقت علمی با نتیجه زیبایی‌شناسی، در درمان انواع ناهنجاری‌های فکی-دندانی با روش‌های ثابت و نامرئی فعالیت می‌کند.",
    credentials: [
      "دکترای دندان‌پزشکی از دانشگاه شهید بهشتی",
      "بورد تخصصی ارتودنسی",
      "دوره تکمیلی الاینر شفاف",
    ],
    experienceYears: 9,
  },
  {
    slug: "dr-hosseini",
    name: "دکتر علی حسینی",
    specialty: "دندان‌پزشک عمومی و اطفال",
    bio: "با رویکردی آرام و دوستانه، تمرکز ویژه‌ای بر درمان کودکان و بیماران مضطرب دارد تا تجربه‌ای بدون استرس برای همه مراجعین رقم بزند.",
    credentials: [
      "دکترای دندان‌پزشکی از دانشگاه اصفهان",
      "دوره تخصصی دندان‌پزشکی کودکان",
      "گواهی مدیریت اضطراب بیمار",
    ],
    experienceYears: 7,
  },
];

export function getDentistBySlug(slug: string) {
  return dentists.find((d) => d.slug === slug);
}