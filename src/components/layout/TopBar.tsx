import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { site, telHref } from "@/content/site";

/** Slim contact strip above the main header (tablet and up). */
export function TopBar() {
  const { phone, email } = site.contact;
  if (!phone && !email) return null;
  return (
    <div className="hidden bg-deep-900 text-[0.8125rem] text-white/75 md:block">
      <Container className="flex h-9 items-center justify-between gap-6">
        <p>
          Revenue cycle management for healthcare providers across the United
          States
        </p>
        <ul className="flex items-center gap-6">
          {email && (
            <li>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {email}
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a
                href={telHref(phone)}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {phone}
              </a>
            </li>
          )}
        </ul>
      </Container>
    </div>
  );
}
