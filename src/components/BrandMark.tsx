type BrandMarkProps = {
  tone?: "navy" | "light";
  className?: string;
  iconClassName?: string;
};

export default function BrandMark({
  tone = "navy",
  className = "size-9 rounded-xl",
  iconClassName = "size-5",
}: BrandMarkProps) {
  const tile =
    tone === "navy"
      ? "bg-brand-navy-900 text-white"
      : "bg-brand-purple-100 text-brand-navy-900";

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center ${tile} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClassName}
      >
        <path d="M12 5.6c-1.7 0-2.7.9-4.2.9-2 0-3.2 1.4-3.2 3.4 0 3 1.7 4.7 2.6 7.3.6 1.7.9 2.9 1.8 2.9.9 0 1-1.7 1.5-3 .3-.9.7-1.5 1.5-1.5s1.2.6 1.5 1.5c.5 1.3.6 3 1.5 3 .9 0 1.2-1.2 1.8-2.9.9-2.6 2.6-4.3 2.6-7.3 0-2-1.2-3.4-3.2-3.4-1.5 0-2.5-.9-4.2-.9Z" />
      </svg>
    </span>
  );
}
