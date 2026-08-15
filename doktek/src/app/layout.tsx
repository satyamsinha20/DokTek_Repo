import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DokTek — Software Development, Start to Finish",
  description:
    "DokTek designs, builds, and maintains web, mobile, and desktop applications for businesses at every stage — from a startup's first product to an enterprise system that needs to grow without breaking.",
  icons: {
    icon: "https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png",
    shortcut: "https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png",
    apple: "https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png",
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
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
