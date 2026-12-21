/**
 * The Central Texas counties Harborfront covers (same coverage as Lonecrest), created by the seed
 * as service areas (/service-areas/<slug>). Edit, hide or add counties in Admin → Service areas.
 * The seed only creates an area whose slug is missing: edits made in Admin are kept.
 */
export type Area = {
  slug: string;
  city: string;
  region: string;
  draft?: boolean;
  intro: string;
  neighborhoods: string[];
  zips: string[];
  localNotes: string[]; // weather, housing stock, local rules — what makes this area different
  featuredServices: string[];
};

const FEATURED = ["property-maintenance", "property-inspections", "turnover-make-ready", "secure-and-stabilize", "landscaping-lawn-care", "debris-trash-removal"];

const COUNTIES: [name: string, towns: string[]][] = [
  ["Travis", ["Austin", "Pflugerville", "Manor", "Lakeway", "Bee Cave", "Lago Vista"]],
  ["Williamson", ["Round Rock", "Georgetown", "Cedar Park", "Leander", "Hutto", "Taylor"]],
  ["Hays", ["San Marcos", "Kyle", "Buda", "Dripping Springs", "Wimberley"]],
  ["Bastrop", ["Bastrop", "Elgin", "Smithville"]],
  ["Caldwell", ["Lockhart", "Luling", "Martindale"]],
  ["Burnet", ["Burnet", "Marble Falls", "Bertram", "Granite Shoals"]],
  ["Blanco", ["Blanco", "Johnson City", "Round Mountain"]],
];

export const areas: Area[] = COUNTIES.map(([name, towns]) => ({
  slug: `${name.toLowerCase()}-tx`,
  city: name,
  region: "TX",
  intro: `Harborfront Property Services handles property maintenance, repairs, inspections, turnovers and lawn care for property managers, lenders, investors and owners in ${name} County, Texas. Contact us to confirm service availability for your ZIP code.`,
  neighborhoods: towns,
  zips: [],
  localNotes: [],
  featuredServices: FEATURED,
}));

/** The placeholder city from the first draft. The seed deletes it. */
export const retiredAreaSlugs = ["example-city"];

export const publishedAreas = areas.filter((a) => !a.draft);

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
