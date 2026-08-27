type IconProps = { className?: string };

export function ImplantIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <path
        d="M20 28C20 16 25 6 32 6s12 10 12 22c0 4-2 6-4 6H24c-2 0-4-2-4-6z"
        className="fill-brand-purple-500"
      />
      <path
        d="M27 34h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2h-1l-2 4-2-4h-2l-2 4-2-4h-1a2 2 0 0 1-2-2V36a2 2 0 0 1 2-2z"
        className="fill-brand-navy-800"
      />
      <path
        d="M25 40h14M25 45h14M26 50h12"
        strokeWidth="2"
        className="stroke-brand-purple-200"
        fill="none"
      />
    </svg>
  );
}

export function OrthodonticsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <path
        d="M19 26C19 15 24 6 32 6s13 9 13 20c0 5-2 8-4 16-2 7-3 14-6 14-2 0-2-8-3-8s-1 8-3 8c-3 0-4-7-6-14-2-8-4-11-4-16z"
        className="fill-brand-purple-500"
      />
      <path
        d="M17 27h30"
        strokeWidth="2.5"
        className="stroke-brand-navy-800"
      />
      <rect x="21" y="23" width="6" height="6" rx="1.5" className="fill-brand-navy-900" />
      <rect x="29" y="23" width="6" height="6" rx="1.5" className="fill-brand-navy-900" />
      <rect x="37" y="23" width="6" height="6" rx="1.5" className="fill-brand-navy-900" />
    </svg>
  );
}

export function RootCanalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <path
        d="M20 24C20 14 25 6 32 6s12 8 12 18c0 5-2 8-4 15-2 8-3 15-6 15-2 0-2-9-4-9s-2 9-4 9c-3 0-4-7-6-15-2-7-4-10-4-15z"
        className="fill-brand-purple-200"
      />
      <path
        d="M28 24c0 8 1 20 4 30 3-10 4-22 4-30"
        strokeWidth="3"
        className="stroke-brand-purple-600"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="46" cy="14" r="6" className="fill-brand-navy-900" />
      <path
        d="M46 11v3l2 2"
        strokeWidth="1.5"
        className="stroke-white"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PediatricIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <path
        d="M20 26C20 15 25 6 32 6s12 9 12 20c0 5-2 8-4 15-2 7-3 13-6 13-2 0-2-8-4-8s-2 8-4 8c-3 0-4-6-6-13-2-7-4-10-4-15z"
        className="fill-brand-purple-400"
      />
      <circle cx="27" cy="22" r="2.5" className="fill-brand-navy-900" />
      <circle cx="37" cy="22" r="2.5" className="fill-brand-navy-900" />
      <path
        d="M27 29c1.5 2 8 2 10-1"
        strokeWidth="2"
        className="stroke-brand-navy-900"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="21" cy="26" r="2" className="fill-brand-purple-200" />
      <circle cx="43" cy="26" r="2" className="fill-brand-purple-200" />
    </svg>
  );
}