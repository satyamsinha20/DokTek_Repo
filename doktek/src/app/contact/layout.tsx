import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact DokTek — Start Your Software Project",
  description:
    "Contact DokTek's software engineering team for web development, mobile apps, e-commerce stores, SaaS platforms, or AI automation. Verified email inquiry with 24-hour response.",
  path: "/contact",
  keywords: [
    "Contact DokTek",
    "hire software developers India",
    "Next.js development quote",
    "custom software consultation",
  ],
});

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div data-no-ads="true">{children}</div>;
}
