// Northern Curiosity: every business fact the site shows, in one place.
// Each fact names its source. Values marked DEMO are stand-ins for the demo
// site: real contact details stay off anything hosted until launch.
//
// Sources:
//   [fb]      their Facebook page, facebook.com/profile.php?id=100083277282111 (read 2026-11-29)
//   [reel]    captions on their Facebook reels (read 2026-11-29)
//   [post]    their Facebook posts, November 2026
//   [cover]   their Facebook cover image (the brand source)
//   [gmaps]   their Google Maps listing for the Fairview shop (checked 2026-11-29)

export const nc = {
  name: "Northern Curiosity Thrift Store and More", // [fb]
  shortName: "Northern Curiosity", // [post] "from all of us at Northern Curiosity"
  tagline: "Thrift Store & More", // [cover] the plank under the wordmark

  // DEMO: set NEXT_PUBLIC_SITE_URL to wherever this is hosted; the fallback is the local dev server.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3016").replace(/\/+$/, ""),

  // [fb] intro: "We are a Thrift shop and Estate Sale service company in Beautiful Northern Michigan."
  intro: "Thrift shop and estate sale service in Beautiful Northern Michigan.",
  // [reel] "There’s always something new to be found! 🔍"
  headline: "There’s always something new to be found!",
  // [reel] "Come visit Northern Curiosity Thrift Store and More! New stock every day!"
  newStock: "New stock every day!",
  // [post] Thanksgiving, Nov 26, 2026
  communities: "We’re grateful to be a small part of these communities we call home.",
  // [reel] "We welcome donations, please call for details"
  donations: "We welcome donations. Please call for details.",

  // DEMO: their real number, (989) 312-3210 [fb], stays off the demo.
  phone: "(989) 555-0186", // DEMO
  phoneHref: "tel:+19895550186", // DEMO
  email: "hello@example.com", // DEMO

  facebook: "https://www.facebook.com/profile.php?id=100083277282111", // [fb]
} as const;

// ---- The two shops -----------------------------------------------------------
// Hours: 0 = Sunday … 6 = Saturday, [open, close] in decimal hours on Michigan
// time, null = closed.
export type DayHours = readonly [number, number] | null;
export type WeekHours = readonly [DayHours, DayHours, DayHours, DayHours, DayHours, DayHours, DayHours];

export type Shop = {
  key: "lewiston" | "fairview";
  town: string;
  street: string;
  cityStateZip: string;
  hours: WeekHours;
  mapsHref: string;
  mapsEmbed: string;
};

// Business name first, so the map pin shows their name, never just the street number.
// e.g. "Northern+Curiosity+Thrift+Store+and+More,+5145+County+Road+612,+Lewiston,+MI+49756"
const mapQuery = (street: string, cityStateZip: string) =>
  [nc.name, street, ...cityStateZip.split(", ")].map((s) => s.replace(/ /g, "+")).join(",+");

const lewistonQuery = mapQuery("5145 County Road 612", "Lewiston, MI 49756");
const fairviewQuery = mapQuery("2041 E Miller Rd", "Fairview, MI 48621");

export const shops: readonly Shop[] = [
  {
    key: "lewiston",
    town: "Lewiston",
    street: "5145 County Road 612", // [fb]
    cityStateZip: "Lewiston, MI 49756", // [fb]
    // [reel] their latest posted hours: "Monday closed, Tuesday closed, Wednesday 10-7,
    // Thursday 12-5, Friday 10-7, Saturday 10-7, Sunday 12-5"
    hours: [[12, 17], null, null, [10, 19], [12, 17], [10, 19], [10, 19]],
    mapsHref: `https://www.google.com/maps/search/?api=1&query=${lewistonQuery}`,
    mapsEmbed: `https://www.google.com/maps?q=${lewistonQuery}&output=embed`,
  },
  {
    key: "fairview",
    town: "Fairview",
    street: "2041 E Miller Rd", // [gmaps] the building just west of Soady Poppers (2051)
    cityStateZip: "Fairview, MI 48621", // [gmaps]
    // [gmaps] Sunday 11–4, Monday–Wednesday closed, Thursday–Saturday 11–5
    hours: [[11, 16], null, null, null, [11, 17], [11, 17], [11, 17]],
    mapsHref: `https://www.google.com/maps/search/?api=1&query=${fairviewQuery}`,
    mapsEmbed: `https://www.google.com/maps?q=${fairviewQuery}&output=embed`,
  },
];

// ---- Navigation --------------------------------------------------------------
// Five plain links (Kindling navigation rule: up to 6 show as plain links). The
// "Hours & directions" button is the main action and isn't part of the menu.
export const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/estate-sales", label: "Estate Sales" },
  { href: "/donations", label: "Donations" },
  { href: "/visit", label: "Visit" },
  { href: "/reviews", label: "Reviews" }, // replaced About (Chris, 2026-11-29)
] as const;

export const mainAction = { href: "/visit", label: "Hours & directions" } as const;
