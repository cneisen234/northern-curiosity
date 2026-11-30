import type { MetadataRoute } from "next";
import { nc } from "@/lib/northern-curiosity";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${nc.siteUrl}/sitemap.xml`,
  };
}
