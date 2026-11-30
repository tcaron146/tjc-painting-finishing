import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { LOCATIONS } from "@/lib/constants";

export default function ServiceAreasSection() {
  return (
    <section
      className="bg-navy py-20 sm:py-24 lg:py-28"
      aria-labelledby="areas-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Where We Work"
            heading="Serving the North Shore & Merrimack Valley"
            subheading="TJC Painting & Finishing serves residential homeowners throughout northeastern Massachusetts, from Haverhill to Newburyport and the towns in between."
            align="left"
            light
            headingAs="h2"
          />
          <Link
            href="/service-areas"
            className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-powder hover:text-white transition-colors"
            aria-label="View all service area pages"
          >
            All service areas <ArrowRight size={14} />
          </Link>
        </div>

        {/* Two-region layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* North Shore */}
          <div className="bg-white/5 border border-white/10 rounded-sm p-8">
            <div className="flex items-center gap-2 mb-5">
              <MapPin size={16} className="text-powder shrink-0" />
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder">
                North Shore
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {LOCATIONS.filter((_, i) => i < 10).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/service-areas/${loc.slug}`}
                  className="text-white/70 hover:text-white text-sm py-1 transition-colors"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Merrimack Valley */}
          <div className="bg-white/5 border border-white/10 rounded-sm p-8">
            <div className="flex items-center gap-2 mb-5">
              <MapPin size={16} className="text-powder shrink-0" />
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder">
                Merrimack Valley
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {LOCATIONS.filter((_, i) => i >= 10).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/service-areas/${loc.slug}`}
                  className="text-white/70 hover:text-white text-sm py-1 transition-colors"
                >
                  {loc.name}
                </Link>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/60 text-xs leading-relaxed">
                Not sure if we serve your town?{" "}
                <Link
                  href="/contact"
                  className="text-powder hover:text-white transition-colors"
                >
                  Contact us
                </Link>{" "}
                — we're happy to discuss your project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
