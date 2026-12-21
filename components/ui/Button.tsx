import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps } from "react";

type Variant = "primary" | "dark" | "secondary" | "ghost" | "light" | "outline-light";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-[0.95rem] font-medium transition-[background-color,border-color,color,transform] duration-150 disabled:opacity-60 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  // Solid near-black: the main call to action on light backgrounds
  primary: "bg-night text-white hover:bg-night-600",
  dark: "bg-night text-white hover:bg-night-600",
  secondary: "border border-line bg-white text-night hover:border-night/30",
  ghost: "px-0 py-1 text-night underline decoration-night/25 underline-offset-4 hover:decoration-night rounded-none",
  // Solid white: the main call to action on dark backgrounds
  light: "bg-white text-night hover:bg-white/90",
  "outline-light": "border border-white/25 text-white hover:border-white/60",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return clsx(base, variants[variant], className);
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
