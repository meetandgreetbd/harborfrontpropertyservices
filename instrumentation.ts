import { site } from "@/lib/site";

/** Runs once when each server instance starts: pin the process clock to BUSINESS_TIME_ZONE if it's set. */
export function register() {
  if (site.timeZone) process.env.TZ = site.timeZone;
}
