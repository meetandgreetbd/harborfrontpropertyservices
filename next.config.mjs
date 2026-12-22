import { readFileSync } from "node:fs";

// Time zone for lead times, the dashboard's "today", booking slots and email times. These use the server
// clock. Set BUSINESS_TIME_ZONE (IANA name, e.g. America/Chicago) to pin it; when it's not set, the
// server's own default zone is used. Re-applied in instrumentation.ts.
const businessTz = process.env.BUSINESS_TIME_ZONE?.trim();
if (businessTz) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: businessTz });
    process.env.TZ = businessTz;
  } catch {
    console.warn(`BUSINESS_TIME_ZONE="${businessTz}" is not a valid time zone; using the server default.`);
  }
}

// Written by scripts/deployment-id.mjs at the start of each build. Lets Next.js detect a browser
// still running an older build and reload it, instead of failing Server Actions (e.g. login).
let deploymentId;
try {
  deploymentId = readFileSync(new URL("./deployment-id.txt", import.meta.url), "utf8").trim() || undefined;
} catch {}

// Plain JS (not next.config.ts): the production host can't load Next's native SWC binary
// (old glibc), and the WASM fallback can't compile a TypeScript config.
/** @type {import("next").NextConfig} */
const nextConfig = {
  deploymentId,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // The build host reports 40+ cores; that many prerender workers each opening database
    // connections exceeds shared hosting's per-user MySQL connection limit.
    cpus: 4,
  },
};

export default nextConfig;
