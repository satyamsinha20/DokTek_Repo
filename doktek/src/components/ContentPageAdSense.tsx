import Script from "next/script";
import { ADSENSE_PUBLISHER_ID } from "@/lib/seo";

/**
 * Loads Google AdSense ONLY on pages that explicitly opt in because they contain
 * substantial, original publisher content (e.g. technical blog articles, detailed
 * service guides, and engineering case studies).
 *
 * This component is intentionally NOT placed in RootLayout so that AdSense never
 * serves ads on non-content screens such as /contact, OTP verification states,
 * confirmation screens, legal pages, error pages, or 404 pages.
 */
export default function ContentPageAdSense() {
  const adsenseEnabled = process.env.NEXT_PUBLIC_ENABLE_ADSENSE !== "false";
  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ADSENSE_PUBLISHER_ID;

  if (!adsenseEnabled || !clientId) {
    return null;
  }

  return (
    <Script
      id="doktek-adsense-content-script"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
    />
  );
}
