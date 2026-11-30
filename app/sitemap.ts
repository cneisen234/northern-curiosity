// Every public page, so search engines find them all. Pages are added here as
// they're built (one at a time, with Chris's review).

import type { MetadataRoute } from "next";
import { nc } from "@/lib/northern-curiosity";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/shop", "/estate-sales", "/donations", "/visit", "/reviews"];
  return pages.map((path) => ({ url: `${nc.siteUrl}${path}` }));
}
