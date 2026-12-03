import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="surface surface-hero py-24 sm:py-32">
      <Container className="text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
          We couldn’t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg">
          The page may have moved or the link may be incorrect.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            View services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
