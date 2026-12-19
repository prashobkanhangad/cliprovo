import { Breadcrumbs, meta } from "@/components/Page";
import { email } from "@/components/Footer";

export const metadata = meta(
  "/terms-and-conditions/",
  "Terms & Conditions",
  "Terms for browsing cliprovo’s editing samples, submitting a project brief and agreeing on deliverables, rights and review schedules.",
);
export default function Page() {
  return (
    <>
      <Breadcrumbs trail={[["Terms & Conditions", "/terms-and-conditions/"]]} />
      <article className="wrap reading">
        <h1>Terms &amp; Conditions</h1>
        <h2>Enquiries and project scope</h2>
        <p>
          Submitting a brief starts a discussion. It does not confirm a booking
          or a deadline. Before editing starts, both parties must agree on the
          scope, deliverables, review process, timing and rights in writing. The
          project agreement governs that work.
        </p>
        <h2>Footage and permissions</h2>
        <p>
          Share only material you’re authorised to provide. This includes
          footage, music, brand assets and any necessary permissions from people
          featured. Retain backups of your original files.
        </p>
        <h2>Use of this website</h2>
        <p>
          Concept samples illustrate editing styles and are not representations
          of past client engagements. Rights in website content remain with
          their respective owners. Do not misuse the enquiry service or
          redistribute portfolio content without permission.
        </p>
        <h2>Questions</h2>
        <p>
          For questions about these terms or a proposed project, email{" "}
          <a href={`mailto:${email}`}>{email}</a>. Nothing here limits rights
          that cannot be excluded under applicable law.
        </p>
      </article>
    </>
  );
}
