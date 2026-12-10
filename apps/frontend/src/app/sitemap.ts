import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smartplayer.ge";

const STATIC_ROUTES = [
  "",
  "/products/cms",
  "/products/corptv",
  "/products/templates",
  "/products/player",
  "/solutions/walls",
  "/solutions/touchscreens",
  "/solutions/menuboards",
  "/solutions/navigations",
  "/industries",
  "/industries/retail",
  "/industries/banks",
  "/industries/education",
  "/industries/gasstations",
  "/industries/sport",
  "/industries/offices",
  "/industries/medicine",
  "/industries/transport",
  "/industries/hotels",
  "/industries/malls",
  "/industries/horeca",
  "/industries/culture",
  "/partners",
  "/faq",
  "/news",
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ["ge", "en"]) {
    for (const route of STATIC_ROUTES) {
      entries.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : "weekly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
  }
  return entries;
}
