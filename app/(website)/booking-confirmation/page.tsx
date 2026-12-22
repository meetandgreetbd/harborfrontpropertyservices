import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, MapPin, Phone } from "lucide-react";
import { db } from "@/lib/db";
import { site } from "@/lib/site";
import { IfPhone, PhoneLink, PhoneText } from "@/components/ui/ContactInfo";
import { pageMeta } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMeta({ title: "Booking received", description: "Your booking with Harborfront Property Services.", path: "/booking-confirmation", noindex: true });

export default function BookingConfirmationPage({ searchParams }: PageProps<"/booking-confirmation">) {
  return (
    <section className="bg-canvas-2 py-16 md:py-24">
      <div className="container-x max-w-2xl">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Confirmation searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function Confirmation({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await connection(); // per-booking page: always rendered at request time
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref.slice(0, 20) : "";
  const booking = ref
    ? await db.lead.findUnique({
        where: { bookingRef: ref },
        select: { bookingRef: true, service: true, optionName: true, scheduledFor: true, address: true, status: true, serviceRef: { select: { bookingMode: true } } },
      })
    : null;

  if (!booking) {
    return (
      <div className="card p-8 text-center">
        <h1 className="text-2xl font-semibold text-night">Booking not found</h1>
        <p className="mt-2 text-muted">Check the link in your confirmation email, or call <PhoneText />.</p>
        <ButtonLink href="/book" className="mt-6">
          Make a booking
        </ButtonLink>
      </div>
    );
  }

  const confirmed = booking.serviceRef?.bookingMode === "INSTANT" || booking.status === "scheduled";
  // Customers book a date only; the arrival time is agreed afterwards, so show the day.
  const when = booking.scheduledFor
    ? new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: site.timeZone }).format(booking.scheduledFor)
    : "";

  return (
    <div className="animate-fade-up card overflow-hidden">
      <div className="border-b border-line px-8 py-10">
        <CheckCircle2 size={28} strokeWidth={1.75} className="text-emerald-700" aria-hidden="true" />
        <h1 className="mt-4 text-[1.75rem] font-semibold tracking-[-0.02em] text-night">{confirmed ? "You're booked" : "Request received"}</h1>
        <p className="mt-2 text-muted">
          {confirmed
            ? "Your date is confirmed — we'll contact you with the arrival time. A confirmation email is on its way."
            : "We'll confirm your date and arrival time shortly — usually the same business day."}
        </p>
      </div>
      <dl className="divide-y divide-line">
        <Row label="Reference">
          <span className="tabular font-medium text-night">{booking.bookingRef}</span>
        </Row>
        <Row label="Service">
          {booking.service}
          {booking.optionName && ` — ${booking.optionName}`}
        </Row>
        <Row label="Date">
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck size={16} className="text-muted" aria-hidden="true" /> {when}
          </span>
        </Row>
        <Row label="Address">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={16} className="text-muted" aria-hidden="true" /> {booking.address}
          </span>
        </Row>
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas-2 px-6 py-5">
        <IfPhone fallback={<span className="text-muted">Need to change it? Reply to the confirmation email</span>}>
          <PhoneLink className="inline-flex items-center gap-2 font-medium text-night hover:text-night/70">
            <Phone size={16} /> Need to change it? <PhoneText />
          </PhoneLink>
        </IfPhone>
        <Link href="/" className="inline-flex items-center gap-2 font-medium text-night underline decoration-night/25 underline-offset-4 hover:decoration-night">
          Back to home
        </Link>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4">
      <dt className="text-[0.9rem] text-muted">{label}</dt>
      <dd className="font-semibold text-night">{children}</dd>
    </div>
  );
}
