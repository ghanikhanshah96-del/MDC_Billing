import type { MetadataRoute } from "next";
import { publishedServices } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/services",
    "/who-we-serve",
    "/how-we-work",
    "/about",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return [
    ...staticPaths.map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...publishedServices.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
