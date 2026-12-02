import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms that apply to your use of the Medvanta Healthcare Solutions website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        By using this website you agree to these terms. If you do not agree,
        please do not use the website.
      </p>

      <h2>Information only</h2>
      <p>
        Content on this website is general information about Medvanta Healthcare
        Solutions and its services. It is not legal, financial, coding or
        compliance advice for your specific situation. Any services are provided
        under a separate written agreement.
      </p>

      <h2>Website content</h2>
      <p>
        The Medvanta name, logo and website content belong to Medvanta
        Healthcare Solutions and may not be copied or reused without permission.
      </p>

      <h2>Changes</h2>
      <p>We may update this website and these terms from time to time.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
