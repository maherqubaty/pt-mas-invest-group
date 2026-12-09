import "./globals.css";
import LanguageProvider from "../components/LanguageProvider";

const SITE_URL = "https://ptmasinvestgroup.com";
const LOGO_URL = `${SITE_URL}/company-logo.webp`;

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "PT MAS INVEST GROUP | Natural Coconut Shell Charcoal Manufacturer Indonesia",
    template: "%s | PT MAS INVEST GROUP",
  },

  description:
    "PT MAS INVEST GROUP is an Indonesian manufacturer and exporter of natural coconut shell charcoal briquettes for shisha and BBQ.",

  keywords: [
    "PT MAS INVEST GROUP",
    "natural coconut shell charcoal",
    "coconut charcoal briquettes",
    "coconut charcoal manufacturer Indonesia",
    "coconut charcoal exporter",
    "shisha charcoal supplier",
    "hookah charcoal",
    "BBQ coconut charcoal",
    "square coconut charcoal briquettes",
    "hexagonal charcoal briquettes",
    "فحم جوز الهند الطبيعي",
    "فحم قشور جوز الهند",
    "فحم الشيشة",
    "فحم الأرجيلة",
    "فحم الشواء",
    "مصنع فحم جوز الهند في إندونيسيا",
    "تصدير فحم جوز الهند",
  ],

  applicationName: "PT MAS INVEST GROUP",
  authors: [{ name: "PT MAS INVEST GROUP" }],
  creator: "PT MAS INVEST GROUP",
  publisher: "PT MAS INVEST GROUP",

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "96x96",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },

  openGraph: {
    title: "PT MAS INVEST GROUP | Natural Coconut Shell Charcoal",
    description:
      "Natural coconut shell charcoal briquettes for shisha and BBQ. Manufacturer and exporter from Indonesia.",
    siteName: "PT MAS INVEST GROUP",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_AR"],
    url: SITE_URL,
    images: [
      {
        url: LOGO_URL,
        width: 1200,
        height: 630,
        alt: "PT MAS INVEST GROUP - Natural Coconut Shell Charcoal",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PT MAS INVEST GROUP | Coconut Shell Charcoal",
    description:
      "Natural coconut shell charcoal briquettes for shisha and BBQ from Indonesia.",
    images: [LOGO_URL],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT MAS INVEST GROUP",
  url: SITE_URL,
  logo: LOGO_URL,
  email: "info@ptmasinvestgroup.com",
  telephone: "+6281227921020",

  description:
    "Indonesian manufacturer and supplier of natural coconut shell charcoal briquettes for shisha and BBQ.",

  address: [
    {
      "@type": "PostalAddress",
      streetAddress:
        "Jalan Raya Juwana Pati, RT.1/RW.1, Ds. Gadingrejo, Juwana (Depan Gapura Gempol)",
      addressLocality: "Pati",
      addressRegion: "Central Java",
      postalCode: "59185",
      addressCountry: "ID",
    },
    {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. Kudus - Cengkalsewu, Pengingwangi, Kasiyan, Kec. Sukolilo",
      addressLocality: "Pati",
      addressRegion: "Central Java",
      postalCode: "59172",
      addressCountry: "ID",
    },
  ],

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+6281227921020",
    email: "info@ptmasinvestgroup.com",
    contactType: "sales",
    availableLanguage: ["English", "Arabic"],
  },

  knowsAbout: [
    "Natural coconut shell charcoal",
    "Shisha charcoal briquettes",
    "BBQ charcoal briquettes",
    "Coconut charcoal manufacturing",
    "Charcoal export",
  ],

  sameAs: ["https://wa.me/6281227921020"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PT MAS INVEST GROUP",
  alternateName: "PT MAS",
  url: SITE_URL,
  inLanguage: ["en", "ar"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </body>
    </html>
  );
}
