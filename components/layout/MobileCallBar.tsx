import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { getSiteInfo } from "@/lib/data/settings";
import clsx from "clsx";

/** Sticky call / book bar on small screens — the two actions people actually take on mobile. */
export async function MobileCallBar() {
  const { phone, phoneHref } = await getSiteInfo();
  return (
    <div className={clsx("sticky bottom-0 z-30 grid gap-2", phone ? "grid-cols-2" : "grid-cols-1", " border-t border-line bg-white p-2 text-[0.95rem] font-medium lg:hidden")}>
      {phone && (
        <a href={phoneHref} className="flex items-center justify-center gap-2 rounded-[10px] border border-line py-3 text-night">
          <Phone size={16} /> Call
        </a>
      )}
      <Link href="/book" className="flex items-center justify-center gap-2 rounded-[10px] bg-night py-3 text-white">
        <CalendarCheck size={16} /> Book online
      </Link>
    </div>
  );
}
