import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="OPR ASHNAAI mark"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="opr-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F7CFF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="url(#opr-grad)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="10.5" stroke="url(#opr-grad)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="3.2" fill="url(#opr-grad)" />
      <path d="M20 3.5v6M20 30.5v6M3.5 20h6M30.5 20h6" stroke="url(#opr-grad)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="OPR ASHNAAI LLP — home"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-90" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-[0.16em] text-paper">
          OPR ASHNAAI
        </span>
        <span className="mt-1 font-mono text-[0.6rem] tracking-[0.28em] text-mute">
          RESEARCH · INVESTMENT
        </span>
      </span>
    </Link>
  );
}
