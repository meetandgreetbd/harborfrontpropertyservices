import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import type { ServiceSummary } from "@/lib/data/catalog";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";

/** Service cards: job photo, category, name, one line, link. No icons, no tints. */
export function ServiceCards({ items, columns = 3 }: { items: ServiceSummary[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={clsx("grid gap-6 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3", columns === 4 && "lg:grid-cols-4")}>
      {items.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 6) * 40}>
          <Link href={`/services/${s.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
            <Photo
              slot={`service-${s.slug}`}
              caption={s.name}
              rounded={false}
              className="aspect-[16/10] w-full"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[0.85rem] text-muted">{s.category}</p>
              <h3 className="mt-1 text-[1.125rem] font-semibold leading-snug text-night">{s.name}</h3>
              <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.shortDescription}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-night">
                View service
                <ArrowRight size={16} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
