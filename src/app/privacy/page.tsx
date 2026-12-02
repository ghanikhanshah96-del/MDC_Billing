import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Notice",
  description:
    "How Medvanta Healthcare Solutions handles information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice">
      <p>
        This notice explains how Medvanta Healthcare Solutions (“Medvanta”,
        “we”) handles information you provide through this website.
      </p>

      <h2>Information we collect</h2>
      <p>
        When you submit our enquiry form, we collect the details you enter,
        which may include:
      </p>
      <ul>
        <li>Your name, work email address and, if provided, phone number</li>
        <li>
          Your practice or organization name, type, size, state and specialty
        </li>
        <li>The services you are interested in and any message you write</li>
      </ul>
      <p>
        The enquiry form is intended for business enquiries only. Please do not
        submit patient information or other protected health information through
        this website.
      </p>

      <h2>How we use it</h2>
      <p>
        We use enquiry information to respond to you, to understand your needs
        and to discuss our services with you. We do not sell the information you
        submit through this website.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        This website does not currently use advertising cookies. If we add
        analytics or other tracking in the future, we will update this notice.
      </p>

      <h2>Contact</h2>
      <p>
        If you have a question about this notice or would like us to update or
        delete the information you submitted, please contact us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
