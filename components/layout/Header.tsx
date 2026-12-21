import { Suspense } from "react";
import { Phone, CalendarCheck } from "lucide-react";
import { getSiteInfo } from "@/lib/data/settings";
import { HeaderNav, NavList } from "./HeaderNav";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ButtonLink } from "@/components/ui/Button";

export async function Header() {
  const info = await getSiteInfo();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          {/* Reads the URL for highlighting, so it streams inside Suspense; the fallback is the same menu un-highlighted */}
          <Suspense fallback={<NavList pathname={null} />}>
            <HeaderNav />
          </Suspense>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {info.phone && (
          <a href={info.phoneHref} className="tabular inline-flex shrink-0 items-center whitespace-nowrap gap-2 rounded-[10px] px-3 py-2 text-[0.92rem] font-medium text-night hover:text-night/70">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas-2 text-night">
              <Phone size={15} strokeWidth={2} aria-hidden="true" />
            </span>
            {info.phone}
          </a>
          )}
          <ButtonLink href="/book" className="px-5 py-2.5">
            <CalendarCheck size={17} aria-hidden="true" /> Book online
          </ButtonLink>
        </div>

        <MobileMenu phone={info.phone} phoneHref={info.phoneHref} />
      </div>
    </header>
  );
}
