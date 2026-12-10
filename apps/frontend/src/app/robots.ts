import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smartplayer.ge";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/ge/admin", "/en/admin", "/ge/portal", "/en/portal"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
