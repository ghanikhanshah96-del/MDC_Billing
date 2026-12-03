import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import {
  RevealObserver,
  revealBootScript,
} from "@/components/motion/RevealObserver";
import { publishedServices } from "@/content/services";
import { site } from "@/content/site";
import "./globals.css";

// Both fonts are open-source (SIL Open Font License) and self-hosted by next/font.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Medvanta Healthcare Solutions | Revenue Cycle Management",
    template: "%s | Medvanta Healthcare Solutions",
  },
  description: site.description,
  applicationName: "Medvanta Healthcare Solutions",
  openGraph: {
    siteName: "Medvanta Healthcare Solutions",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#174A78",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const headerServices = publishedServices.map(
    ({ slug, shortTitle, summary, icon }) => ({
      slug,
      shortTitle,
      summary,
      icon,
    }),
  );

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName ?? "Medvanta Healthcare Solutions",
    url: site.url,
    logo: `${site.url}/icon.svg`,
    areaServed: "US",
    description: site.description,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  };

  return (
    <html
      lang="en-US"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <RevealObserver />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-deep px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <TopBar />
        <Header services={headerServices} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
