/**
 * Phone numbers are stored as one display string in SiteSettings.phone:
 * North American numbers as "(555) 123-4567" (the site's long-standing format),
 * everything else with its country code, e.g. "+44 20 7946 0958".
 * The admin form edits them as two parts: country code + number.
 */
export const countryCodes = [
  { code: "+1", label: "US / Canada" },
  { code: "+44", label: "United Kingdom" },
  { code: "+61", label: "Australia" },
  { code: "+64", label: "New Zealand" },
  { code: "+353", label: "Ireland" },
  { code: "+52", label: "Mexico" },
  { code: "+49", label: "Germany" },
  { code: "+33", label: "France" },
  { code: "+34", label: "Spain" },
  { code: "+971", label: "UAE" },
  { code: "+91", label: "India" },
  { code: "+880", label: "Bangladesh" },
] as const;

export type CountryCode = (typeof countryCodes)[number]["code"];

const byLength = [...countryCodes].sort((a, b) => b.code.length - a.code.length);

/** "(555) 123-4567" → { code: "+1", local: "(555) 123-4567" }; "+44 20 7946 0958" → { code: "+44", local: "20 7946 0958" } */
export function splitPhone(stored: string): { code: string; local: string } {
  const s = stored.trim();
  if (!s.startsWith("+")) return { code: "+1", local: s };
  const compact = s.replace(/[^\d+]/g, "");
  const match = byLength.find((c) => compact.startsWith(c.code));
  if (!match) return { code: "+1", local: s };
  // Drop the code (however it was spaced) and keep the rest as typed
  let digitsToSkip = match.code.length - 1;
  let i = 1;
  while (digitsToSkip > 0 && i < s.length) {
    if (/\d/.test(s[i])) digitsToSkip--;
    i++;
  }
  return { code: match.code, local: s.slice(i).replace(/^[\s.\-)]+/, "") };
}

/** Formats the number part as it is typed. North American numbers get (555) 123-4567. */
export function formatLocal(code: string, input: string) {
  const digits = input.replace(/\D/g, "");
  if (code !== "+1") return input.replace(/[^\d\s()-]/g, "").replace(/\s{2,}/g, " ").slice(0, 20);
  const d = digits.replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length <= 3) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/** Joins the two parts back into the stored display string. */
export function joinPhone(code: string, local: string) {
  const l = local.trim();
  if (!l) return "";
  return code === "+1" ? l : `${code} ${l}`;
}
