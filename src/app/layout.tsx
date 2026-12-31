import type { Metadata, Viewport } from "next";
import {
  Inter,
  Noto_Sans_Sinhala,
  Noto_Sans_Tamil,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  display: "swap",
});

const siteUrl = "https://pitstopiq.com";
// Title leads with the phrases Sri Lankan garages search for; brand goes last.
const title = "Garage & Vehicle Service Center Software Sri Lanka | PitstopIQ";
const description =
  "Garage management software for Sri Lankan service centers: digital job cards, vehicle service history and automatic SMS service reminders. From LKR 4,999/month.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "PitstopIQ",
  keywords: [
    "garage management software Sri Lanka",
    "vehicle service center software",
    "service center management Sri Lanka",
    "service station software Sri Lanka",
    "automatic SMS reminders",
    "garage management SaaS",
    "PitstopIQ",
  ],
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "PitstopIQ",
    locale: "en_LK",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PitstopIQ - Vehicle Service Center Management SaaS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Site-wide Organization + WebSite graph. Product (SoftwareApplication) and
  // FAQPage markup live on the home page, where that content is shown.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "PitstopIQ",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo.png`,
          width: 600,
          height: 359,
        },
        email: "info@lumoraventures.com",
        telephone: "+94711100800",
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        parentOrganization: { "@type": "Organization", name: "Lumora Ventures PVT Ltd" },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "PitstopIQ",
        inLanguage: "en-LK",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} ${notoSinhala.variable} ${notoTamil.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
