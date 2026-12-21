import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/lib/site";
import { PhoneText } from "@/components/ui/ContactInfo";
import { industries } from "@/lib/industries";
import { getPublishedAreas, getServices } from "@/lib/data/catalog";
import { generalFaqs } from "@/lib/faqs";
import { seoFor } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCards } from "@/components/services/ServiceCards";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reviews } from "@/components/sections/Reviews";

export function generateMetadata() {
  return seoFor("/");
}

const trust = [site.insured ? "Fully insured" : "Licensed crew", "Photos on every job", "Free written quotes", "One itemized invoice"];

const steps = [
  { title: "Book or send the job", body: "Pick a date online, call, or send a work order. Photos help us price it faster." },
  { title: "Get a clear price", body: "A written quote or a flat price — and a date. Nothing starts without your OK." },
  { title: "We do the work", body: "On the day we said. If something changes on site, we call before we carry on." },
  { title: "Photos & invoice", body: "Before-and-after photos and one itemized invoice, the same day." },
];

export default async function HomePage() {
  const [allServices, publishedAreas] = await Promise.all([getServices(), getPublishedAreas()]);
  const featured = allServices.filter((s) => s.isFeatured);
  const homeServices = (featured.length ? featured : allServices).slice(0, 6);

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="bg-night text-white">
        <div className="container-x grid gap-14 pb-20 pt-16 md:pb-24 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="animate-fade-up lg:col-span-7">
            <p className="text-[0.9rem] text-white/60">
              Property maintenance in {site.primaryCity}, {site.primaryRegion}
            </p>
            <h1 className="h-hero mt-5 text-white">Property care that shows up, fixes it, and sends the photos</h1>
            <p className="mt-6 max-w-xl text-[1.1rem] leading-relaxed text-white/70">
              Repairs, unit turnovers, inspections and vacant-property care for property managers, lenders, investors and
              owners in {site.primaryCity}. One crew, one invoice, and a photo report on every job.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/book" variant="light" className="px-6 py-3.5 text-[1rem]">
                Book online
              </ButtonLink>
              <ButtonLink href="/request-estimate" variant="outline-light" className="px-6 py-3.5 text-[1rem]">
                Get a free quote
              </ButtonLink>
            </div>
            <ul className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[0.92rem] text-white/70">
              {trust.map((text) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Check size={16} className="shrink-0 text-white/50" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Job photo with the work-order checklist that comes with every job */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Photo slot="hero" caption="Our crew finishing a unit turnover" priority className="aspect-[4/5] w-full rounded-[16px]" sizes="(min-width: 1024px) 40vw, 90vw" />
            <div className="absolute bottom-4 left-4 right-4 rounded-[12px] bg-white p-4 text-ink sm:right-auto sm:w-64">
              <p className="text-[0.85rem] font-medium text-muted">Every job includes</p>
              <ul className="mt-2 space-y-1.5 text-[0.9rem]">
                {["Written quote first", "Before and after photos", "One clear invoice"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check size={16} className="shrink-0 text-night" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── SERVICES ───────────── */}
      <section className="relative bg-canvas-2 py-20 md:py-28">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Our services</p>
              <h2 className="h-section mt-3 text-night">The work most buildings actually need</h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
                No remodels, no roofs. Just the maintenance, repairs and preservation work that keeps a property rented, safe
                and up to code.
              </p>
            </div>
            <ButtonLink href="/services" variant="secondary">
              All services <ArrowRight size={17} />
            </ButtonLink>
          </Reveal>
          <div className="mt-12">
            <ServiceCards items={homeServices} />
          </div>
        </div>
      </section>

      {/* ───────────── WHO WE SERVE ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Who we work with</p>
            <h2 className="h-section mt-3 text-night">Built for people who manage more than one property</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              Approval limits, photo standards, monthly billing — we work the way property professionals need.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => {
              return (
                <Reveal key={ind.slug} delay={i * 40}>
                  <Link href={`/industries/${ind.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                    <Photo slot={`industry-${ind.slug}`} caption={ind.name} rounded={false} className="aspect-[16/10] w-full" sizes="(min-width: 1024px) 25vw, 50vw" />
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-[1.1rem] font-semibold text-night">{ind.name}</h3>
                      <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted">{ind.headline}.</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-night">
                        How we help <ArrowRight size={16} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── HOW IT WORKS (dark) ───────────── */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-white/60">How it works</p>
            <h2 className="h-section mt-3 text-white">Four steps, and you always know where the job is</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 40} className="pt-6">
                <span className="tabular text-[0.9rem] font-medium text-white/50">Step {i + 1}</span>
                <h3 className="mt-3 text-[1.1rem] font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── PROOF ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="relative">
              <Photo slot="proof-before" caption="Before — damaged drywall" className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 30vw, 50vw" />
              <span className="absolute left-3 top-3 rounded-[6px] bg-white px-2.5 py-1 text-[0.8rem] font-medium text-night">Before</span>
            </div>
            <div className="relative">
              <Photo slot="proof-after" caption="After — patched and painted" className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 30vw, 50vw" />
              <span className="absolute left-3 top-3 rounded-[6px] bg-night px-2.5 py-1 text-[0.8rem] font-medium text-white">After</span>
            </div>
            <div className="relative col-span-2">
              <Photo slot="proof-lockbox" caption="Lockbox installed, code logged" className="aspect-[16/7] w-full" sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="eyebrow">What you get back</p>
            <h2 className="h-section mt-3 text-night">A photo report you can forward to the owner as-is</h2>
            <p className="prose-body mt-5">
              Every work order closes with before-and-after photos, a short note on what we did, and anything we spotted
              that you should know about. Lender clients get photos in the order their portal needs.
            </p>
            <ul className="mt-6 space-y-3">
              {["Time-stamped before and after photos", "Notes on anything else we spotted", "Itemized invoice, same day"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[0.98rem] text-ink">
                  <Check size={16} className="shrink-0 text-night" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="ghost" className="mt-7">
              More about how we work <ArrowRight size={16} />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <Reviews />

      {/* ───────────── AREAS ───────────── */}
      <section className="bg-canvas-2 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Where we work</p>
            <h2 className="h-section mt-3 text-night">Based in {site.primaryCity}, working across the area</h2>
            {publishedAreas.length > 0 ? (
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {publishedAreas.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/service-areas/${a.slug}`} className="inline-flex items-center rounded-[8px] border border-line bg-white px-3.5 py-2 text-[0.92rem] font-medium text-night transition-colors hover:border-night/30">
                      {a.city}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="prose-body mt-5">Not sure if you&apos;re in range? Call <PhoneText /> and we&apos;ll tell you straight away.</p>
            )}
            <ButtonLink href="/service-areas" variant="secondary" className="mt-8">
              See all service areas <ArrowRight size={17} />
            </ButtonLink>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <Photo slot="areas-map" caption="Neighborhoods we cover" className="aspect-[16/11] w-full" sizes="(min-width: 1024px) 55vw, 100vw" />
          </Reveal>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-3 text-night">Straight answers</h2>
            <p className="mt-4 text-muted">
              Can&apos;t find yours?{" "}
              <Link href="/contact" className="font-medium text-night underline decoration-night/25 underline-offset-4 hover:decoration-night">
                Ask us
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <FaqList faqs={generalFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
