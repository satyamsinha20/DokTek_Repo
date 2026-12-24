import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import ConsentBanner from "@/components/ConsentBanner";
import JsonLd from "@/components/JsonLd";
import {
  ADSENSE_PUBLISHER_ID,
  SITE_LOGO,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_URL,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DokTek — Software Development, Technical Guides & Digital Solutions",
    template: "%s | DokTek",
  },
  description:
    "DokTek designs, builds, and maintains web applications, mobile apps, e-commerce platforms, custom software, SaaS products, and AI automation systems — alongside practical engineering guides for founders and teams.",
  applicationName: SITE_NAME,
  authors: [{ name: "DokTek Engineering Team", url: `${SITE_URL}/about` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "DokTek — Software Development, Technical Guides & Digital Solutions",
    description:
      "Web applications, mobile apps, e-commerce platforms, custom software, SaaS engineering, and original technical articles by DokTek.",
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "DokTek Digital Solutions & Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DokTek — Software Development & Digital Solutions",
    description:
      "Custom web, mobile, e-commerce, SaaS, and AI engineering solutions from India for global businesses.",
    images: [SITE_OG_IMAGE],
  },
  icons: {
    icon: SITE_LOGO,
    shortcut: SITE_LOGO,
    apple: SITE_LOGO,
  },
  other: {
    "google-adsense-account": ADSENSE_PUBLISHER_ID,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={montserrat.variable}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body suppressHydrationWarning>
        <JsonLd data={[getOrganizationSchema(), getWebsiteSchema()]} />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
