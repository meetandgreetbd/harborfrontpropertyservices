"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { mainNav } from "@/lib/site";

/** "/industries/property-managers" belongs to the "/industries" section, etc. */
function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  const base = href.split("/").slice(0, 2).join("/");
  return pathname === href || pathname === base || pathname.startsWith(base + "/");
}

/** Main menu: full-strength ink links; the current section sits in a solid dark pill. */
export function NavList({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex items-center gap-1 text-[0.95rem] font-medium">
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "rounded-[8px] px-3 py-2 transition-colors duration-150",
                active ? "bg-night text-white" : "text-ink hover:bg-canvas-2",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Reads the URL to highlight the current section (render inside <Suspense>). */
export function HeaderNav() {
  return <NavList pathname={usePathname()} />;
}
