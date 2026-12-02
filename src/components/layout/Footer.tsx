import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Section";
import { footerNav, legalNav } from "@/content/navigation";
import { publishedServices } from "@/content/services";
import { site } from "@/content/site";

export function Footer() {
  const { email, phone, address } = site.contact;

  return (
    <footer className="bg-deep-900 text-white/70">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed">
              Revenue cycle management for healthcare providers across the
              United States, from independent practices to larger medical
              groups.
            </p>
            {/* Contact details render only once confirmed in src/content/site.ts */}
            {(email || phone || address) && (
              <ul className="mt-5 space-y-1 text-[0.9375rem]">
                {phone && (
                  <li>
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="hover:text-white"
                    >
                      {phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="hover:text-white">
                      {email}
                    </a>
                  </li>
                )}
                {address && <li>{address}</li>}
              </ul>
            )}
          </div>

          <nav
            aria-label="Footer"
            className="grid gap-8 sm:grid-cols-3 lg:col-span-8"
          >
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                {publishedServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="hover:text-white"
                    >
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear />{" "}
            {site.legalName ?? "Medvanta Healthcare Solutions"}. Serving
            healthcare providers in the United States.
          </p>
          <ul className="flex gap-5">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

/** Cached so pages stay static; refreshed daily so the year rolls over. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
