// Runs before `next build` (see package.json "build"), so every deploy adds the service areas
// from prisma/seed-data/areas.ts that the live database is missing. Create-only: areas edited in
// Admin → Service areas are never changed. Never fails the build.
import "dotenv/config";
import { db } from "../lib/db";
import { syncAreas } from "../prisma/sync-areas";

const log = (m: string) => console.log(`[seed-areas] ${m}`);

async function main() {
  if (!process.env.DATABASE_URL) return log("DATABASE_URL not set, skipping");
  const r = await syncAreas(db);
  log(`added ${r.created} of ${r.total} service area(s), removed ${r.deleted} placeholder(s)`);
}

main()
  .catch((e) => log(`could not add service areas: ${String(e?.message ?? e).split("\n")[0].slice(0, 200)}`))
  .finally(async () => {
    await db.$disconnect().catch(() => {});
    process.exit(0);
  });
