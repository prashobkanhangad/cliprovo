import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./pages.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
