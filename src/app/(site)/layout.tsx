import { Header } from "@/components/Header";
import { Footer, Logo, social, email } from "@/components/Footer";
import { Attribution } from "@/components/Attribution";
import { Schema, site } from "@/components/Page";

export default function Site({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Attribution />
      <Schema
        value={{
          "@graph": [
            {
              "@type": "Organization",
              "@id": site + "/#organization",
              name: "cliprovo",
              url: site + "/",
              email,
              logo: site + "/icon.svg",
              sameAs: social.map(([, url]) => url),
            },
            {
              "@type": "WebSite",
              "@id": site + "/#website",
              name: "cliprovo",
              url: site + "/",
              inLanguage: "en",
              publisher: { "@id": site + "/#organization" },
            },
          ],
        }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header logo={<Logo />} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
