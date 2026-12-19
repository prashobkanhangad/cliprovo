import { Breadcrumbs, meta } from "@/components/Page";
import { email } from "@/components/Footer";

export const metadata = meta(
  "/privacy-policy/",
  "Privacy Policy",
  "How cliprovo processes enquiry details, project links, campaign attribution and contact information, and how to request access or deletion.",
);
export default function Page() {
  return (
    <>
      <Breadcrumbs trail={[["Privacy Policy", "/privacy-policy/"]]} />
      <article className="wrap reading">
        <h1>Privacy Policy</h1>
        <h2>Project enquiries</h2>
        <p>
          cliprovo uses the contact details, country, project information and
          links you submit to assess the work, respond to your request and
          manage follow-up. Please don’t submit passwords, confidential footage
          or sensitive personal information through this form.
        </p>
        <h2>Site data</h2>
        <p>
          We use browser session storage to remember the page you landed on,
          campaign tags and the service you viewed. When you enquire, we save
          this information alongside your brief to understand which pages led to
          the enquiry. We use temporary rate limits to prevent automated
          submissions.
        </p>
        <h2>Storage and service providers</h2>
        <p>
          Enquiries are stored in MongoDB. Hosting, database and transactional
          email providers, including Resend, may process data outside your
          country. We use your details to take steps at your request before a
          project and for our legitimate interests in running and protecting
          this service. We keep records as needed for those purposes and
          applicable legal obligations.
        </p>
        <h2>Your choices</h2>
        <p>
          To request access, correction, deletion or a copy of your information,
          or to object to or restrict processing, contact{" "}
          <a href={`mailto:${email}`}>{email}</a>. Depending on your location,
          you may also contact your local data protection authority.
        </p>
      </article>
    </>
  );
}
