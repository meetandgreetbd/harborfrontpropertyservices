import Link from "next/link";
import clsx from "clsx";

/**
 * The Harborfront mark: an "H" under a roof (the property) standing on a waterline (the harbor).
 * Same drawing as app/icon.svg, so the favicon and the header match.
 */
export function LogoMark({ size = 34, tone = "dark" }: { size?: number; tone?: "dark" | "light" }) {
  const tile = tone === "dark" ? "#0d1117" : "#ffffff";
  const ink = tone === "dark" ? "#ffffff" : "#0d1117";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="8" fill={tile} />
      <g stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 14 16 6.5 25 14" />
        <path d="M10 11.8V22M22 11.8V22M10 17.2h12" />
      </g>
      <path d="M7 26.2q1.5-1.6 3 0t3 0 3 0 3 0 3 0 3 0" stroke={ink} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label="Harborfront Property Services, home"
      className={clsx("inline-flex items-center gap-3", tone === "dark" ? "text-night" : "text-canvas")}
    >
      <LogoMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.1rem] font-semibold tracking-[-0.01em]">Harborfront</span>
        <span className="mt-1 text-[0.75rem] font-medium opacity-70">Property Services</span>
      </span>
    </Link>
  );
}
