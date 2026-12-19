import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  invert?: boolean;
  compact?: boolean;
}

export function BrandLogo({ href = "/", invert = false, compact = false }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
          invert
            ? "border-blue-400/30 bg-blue-600 text-white"
            : "border-[#0A1628]/10 bg-[#0A1628] text-white dark:border-blue-500/30 dark:bg-blue-600"
        }`}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 6.5C5 5.67157 5.67157 5 6.5 5H18V8.5H8.5V10.75H16V13.75H8.5V16H18V19.5H6.5C5.67157 19.5 5 18.8284 5 18V6.5Z"
            fill="currentColor"
          />
          <rect x="17" y="10.25" width="3.2" height="3.5" rx="0.75" fill="#93C5FD" />
        </svg>
      </span>
      {!compact && (
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            invert ? "text-white" : "text-[#0A1628] dark:text-slate-50"
          }`}
        >
          EXAMIFY
        </span>
      )}
    </Link>
  );
}

