import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";

/** Inner-page header: plain dark band, white heading, quiet lead. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-night text-white">
      <div className="container-x pb-16 pt-8 md:pb-20">
        <div className="[&_a]:text-white/60 [&_a:hover]:text-white [&_nav]:text-white/50 [&_span]:text-white/70">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            {eyebrow && <p className="eyebrow text-white/60">{eyebrow}</p>}
            <h1 className="mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.022em] text-white">{title}</h1>
          </div>
          {lead && <div className="text-[1.05rem] leading-relaxed text-white/70 md:col-span-4 md:pb-2">{lead}</div>}
        </div>
        {children && <div>{children}</div>}
      </div>
    </section>
  );
}
