import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import { site } from "@/lib/site";
import "./globals.css";
import "./pages.css";

export const metadata = { metadataBase: new URL(site) };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
