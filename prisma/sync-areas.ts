/**
 * Adds the service areas from prisma/seed-data/areas.ts that the database doesn't have yet and deletes
 * the retired placeholder slugs. Create-only: an area that already exists (or was edited in Admin →
 * Service areas) is left alone. Used by prisma/seed.ts and, on every deploy, by scripts/seed-areas.ts.
 */
import type { PrismaClient } from "../lib/generated/prisma/client";
import { areas, retiredAreaSlugs } from "./seed-data/areas";

export async function syncAreas(db: PrismaClient) {
  const retired = await db.serviceArea.deleteMany({ where: { slug: { in: retiredAreaSlugs } } });

  const services = await db.service.findMany({ select: { id: true, slug: true } });
  const ids = new Map(services.map((s) => [s.slug, s.id]));

  let created = 0;
  for (const [i, a] of areas.entries()) {
    if (await db.serviceArea.findUnique({ where: { slug: a.slug } })) continue;
    await db.serviceArea.create({
      data: {
        slug: a.slug,
        city: a.city,
        region: a.region,
        intro: a.intro,
        neighborhoods: a.neighborhoods,
        zipCodes: a.zips,
        localNotes: a.localNotes,
        isPublished: !a.draft,
        sortOrder: i,
        services: {
          create: a.featuredServices.filter((s) => ids.has(s)).map((s, j) => ({ serviceId: ids.get(s)!, sortOrder: j })),
        },
      },
    });
    created++;
  }
  return { created, deleted: retired.count, total: areas.length };
}
