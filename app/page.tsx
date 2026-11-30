import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FeaturedWork from "@/components/sections/FeaturedWork";
import ServiceAreasSection from "@/components/sections/ServiceAreasSection";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import { localBusinessSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title:
    "TJC Painting & Finishing | Residential Painters North Shore & Merrimack Valley MA",
  description:
    "TJC Painting & Finishing provides professional residential painting, trim and finish work, exterior painting, and deck staining for homeowners across the North Shore and Merrimack Valley, Massachusetts. Free estimates.",
  alternates: {
    canonical:
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://tjcpaintingfinishing.com",
  },
  openGraph: {
    title:
      "TJC Painting & Finishing | Residential Painters North Shore MA",
    description:
      "Professional residential painting, finish work, and home services for the North Shore and Merrimack Valley. Interior painting, exterior painting, trim work, deck staining, and more.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tjcpaintingfinishing.com",
    type: "website",
  },
};

export default function HomePage() {
  const schema = localBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <FeaturedWork />
      <ServiceAreasSection />
      <Testimonials />
      <CTABanner />
    </>
  );
}
