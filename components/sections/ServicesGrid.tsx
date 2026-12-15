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
import SectionHeader from "@/components/ui/SectionHeader";
import { PRIMARY_SERVICES, SECONDARY_SERVICES } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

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

export default function ServicesGrid() {
  return (
    <section
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          eyebrow="The Work"
          heading="Painting & Finishing for Massachusetts Homes"
          subheading="Painting and finish work are the focus. Everything else follows from getting those right."
          align="center"
          headingAs="h2"
        />

        {/* ── Primary Services — prominent 2×2 grid ── */}
        <div
          id="services-heading"
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {PRIMARY_SERVICES.map((service) => {
            const Icon = iconMap[service.icon] ?? Home;
            return (
              <div
                key={service.id}
                className="flex gap-6 p-7 border border-slate-100 rounded-sm bg-white"
              >
                {/* Icon */}
                <div className="shrink-0 mt-0.5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-sm bg-cream">
                    <Icon size={22} className="text-navy" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-xl text-navy mb-2.5 leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Secondary Services — compact 4-column row ── */}
        <div className="mt-5">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
            Additional Services
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {SECONDARY_SERVICES.map((service) => {
              const Icon = iconMap[service.icon] ?? Home;
              return (
                <div
                  key={service.id}
                  className="flex items-center gap-3 p-4 bg-cream border border-transparent rounded-sm"
                >
                  <Icon size={16} className="text-slate-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-600 leading-tight">
                    {service.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
