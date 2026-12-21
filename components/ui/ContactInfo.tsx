import { getSiteInfo } from "@/lib/data/settings";

/**
 * Business phone / email from Admin → Settings → Site info (cached; updates when saved).
 * When no phone is saved, every phone element renders nothing.
 */
export async function PhoneText() {
  return <>{(await getSiteInfo()).phone}</>;
}

/** Renders children only when a phone number is set; otherwise the fallback (if any). */
export async function IfPhone({ children, fallback = null }: { children: React.ReactNode; fallback?: React.ReactNode }) {
  return <>{(await getSiteInfo()).phone ? children : fallback}</>;
}

export async function PhoneLink({ className, children }: { className?: string; children?: React.ReactNode }) {
  const { phone, phoneHref } = await getSiteInfo();
  if (!phone) return null;
  return (
    <a href={phoneHref} className={className}>
      {children ?? phone}
    </a>
  );
}

export async function EmailLink({ className }: { className?: string }) {
  const { email } = await getSiteInfo();
  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
