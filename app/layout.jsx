import "./globals.css";
import LanguageProvider from "../components/LanguageProvider";

export const metadata = {
  metadataBase: new URL("https://ptmasinvestgroup.com"),
  title: {
    default: "PT MAS INVEST GROUP | Natural Coconut Shell Charcoal",
    template: "%s | PT MAS INVEST GROUP"
  },
  description: "PT MAS INVEST GROUP manufactures and supplies natural coconut shell charcoal briquettes for shisha and BBQ. Explore product shapes, custom sizes, packaging and export inquiries from Pati, Central Java, Indonesia.",
  keywords: ["PT MAS INVEST GROUP", "coconut charcoal", "charcoal briquettes", "natural coconut shell charcoal", "square coconut charcoal briquettes", "hexagonal coconut charcoal briquettes", "barbecue charcoal", "Indonesia charcoal exporter"],
  openGraph: {
    title: "PT MAS INVEST GROUP",
    description: "Natural Coconut Shell Charcoal — Square, hexagonal and BBQ coconut-shell charcoal from Indonesia.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_AR"]
  },
  twitter: { card: "summary_large_image", title: "PT MAS INVEST GROUP | Coconut Shell Charcoal", description: "Natural coconut shell charcoal briquettes for shisha and BBQ." },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
