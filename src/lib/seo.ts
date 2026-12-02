import type { Metadata } from "next";
import { site } from "@/content/site";

/** Builds consistent per-page metadata with canonical URL and Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Medvanta Healthcare Solutions`,
      description,
      url: path,
      siteName: "Medvanta Healthcare Solutions",
      locale: "en_US",
      type: "website",
    },
  };
}

export const siteUrl = site.url;
