import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import TechStack from "@/components/TechStack";
import Portfolio from "@/components/Portfolio";
import LatestGuides from "@/components/LatestGuides";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import { homepageFaqs } from "@/data/faqs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildPageMetadata, getFaqSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DokTek — Software Development, Technical Guides & Digital Solutions",
  description:
    "DokTek designs, builds, and maintains web applications, mobile apps, e-commerce platforms, custom software, SaaS products, and AI automation systems — plus practical software engineering guides.",
  path: "/",
  keywords: [
    "DokTek",
    "software development company India",
    "Next.js development",
    "mobile app development",
    "custom software",
    "SaaS development",
    "AI automation",
  ],
});

export default function Home() {
  return (
    <main>
      <JsonLd data={getFaqSchema(homepageFaqs)} />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Solutions />
      <TechStack />
      <Portfolio />
      <LatestGuides />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
