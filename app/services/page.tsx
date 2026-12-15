import type { Metadata } from "next";
import {
  PaintbrushVertical,
  Home,
  Layers,
  Scissors,
  Droplets,
  Cloud,
  CloudRain,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/metadata";
import { PRIMARY_SERVICES, SECONDARY_SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Services | TJC Painting & Finishing | North Shore MA",
  description:
    "TJC Painting & Finishing offers a full range of residential painting and finishing services — interior painting, exterior painting, trim work, deck staining, soft washing, pressure washing, gutter cleaning, and window cleaning.",
  path: "/services",
});

const iconMap: Record<string, LucideIcon> = {
  "paintbrush-2": PaintbrushVertical,
  home: Home,
  layers: Layers,
  scissors: Scissors,
  droplets: Droplets,
  cloud: Cloud,
  "cloud-rain": CloudRain,
  sparkles: Sparkles,
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            heading="Quality Painting & Finishing for Every Part of Your Home"
            subheading="TJC offers a full range of residential painting and finishing services. The goal on every project is the same: clean prep, quality materials, and a finish that holds up for years."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Primary Services ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PRIMARY_SERVICES.map((service) => {
              const Icon = iconMap[service.icon] ?? Home;
              return (
                <div
                  key={service.id}
                  className="flex gap-6 p-7 border border-slate-100 rounded-sm bg-white"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="flex items-center justify-center w-12 h-12 rounded-sm bg-cream">
                      <Icon size={22} className="text-navy" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-serif text-xl text-navy mb-2.5 leading-snug">
                      {service.name}
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Secondary Services ── */}
          <div className="mt-10">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">
              Additional Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SECONDARY_SERVICES.map((service) => {
                const Icon = iconMap[service.icon] ?? Home;
                return (
                  <div
                    key={service.id}
                    className="flex gap-6 p-7 border border-slate-100 rounded-sm bg-white"
                  >
                    <div className="shrink-0 mt-0.5">
                      <div className="flex items-center justify-center w-12 h-12 rounded-sm bg-cream">
                        <Icon size={22} className="text-navy" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-serif text-xl text-navy mb-2.5 leading-snug">
                        {service.name}
                      </h2>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Get Started?"
        subheading="Request a free estimate. Every estimate starts with an on-site visit."
      />
    </>
  );
}
