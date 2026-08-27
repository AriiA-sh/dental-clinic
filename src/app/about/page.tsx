import { Target, Sparkles, Stethoscope } from "lucide-react";

export const metadata = {
  title: "درباره ما | کلینیک دندان‌پزشکی",
};

const specialties = [
  "ایمپلنت و جراحی فک و صورت",
  "ارتودنسی ثابت و نامرئی",
  "دندان‌پزشکی ترمیمی و زیبایی",
  "دندان‌پزشکی کودکان",
  "لابراتوار داخلی و پروتزهای دیجیتال",
];

const facilities = [
  "دستگاه رادیوگرافی دیجیتال با تشعشع پایین",
  "لابراتوار داخلی مجهز به اسکن دیجیتال",
  "اتاق‌های درمان مجزا و استریل",
  "سیستم نوبت‌دهی و پیگیری هوشمند",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          درباره کلینیک دندان‌پزشکی
        </h1>
        <p className="mt-3 text-brand-navy-700">
          داستان ما، ماموریت ما و آنچه ما را متفاوت می‌کند
        </p>
      </div>

      {/* تاریخچه و ماموریت */}
      <section className="mb-14">
        <div className="mb-4 flex items-center gap-2">
          <Target size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            تاریخچه و مأموریت
          </h2>
        </div>
        <p className="leading-9 text-brand-navy-800">
          کلینیک ما با هدف ارائه خدمات دندان‌پزشکی باکیفیت و در دسترس، در کنار
          محیطی آرام و بدون استرس برای بیماران تاسیس شده است. طی سال‌های
          فعالیت، تلاش کرده‌ایم با به‌روزرسانی مداوم دانش و تجهیزات، تجربه‌ای
          فراتر از یک ویزیت معمولی دندان‌پزشکی برای بیماران خود فراهم کنیم.
          ماموریت ما، حفظ سلامت و اعتماد به نفس بیماران از طریق لبخندی سالم
          است.
        </p>
      </section>

      {/* تجهیزات و امکانات */}
      <section className="mb-14">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            تجهیزات و امکانات
          </h2>
        </div>
        <ul className="flex flex-col gap-3">
          {facilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 leading-7 text-brand-navy-800"
            >
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-purple-500" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* زمینه‌های تخصصی */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Stethoscope size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            زمینه‌های تخصصی
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {specialties.map((item) => (
            <span
              key={item}
              className="rounded-full bg-brand-purple-100 px-4 py-2 text-sm font-medium text-brand-purple-700"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}