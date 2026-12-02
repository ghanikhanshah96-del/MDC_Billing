import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Section";
import { OwnerNote } from "@/components/ui/OwnerNote";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        title={title}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="prose-mv max-w-3xl text-[1.0625rem]">
            <OwnerNote>
              This page is a plain-language draft describing how this website
              works. It must be reviewed by the owner and a qualified legal
              advisor before launch.
            </OwnerNote>
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
