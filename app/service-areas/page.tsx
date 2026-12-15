import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/metadata";
import { LOCATIONS, SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Service Areas | TJC Painting & Finishing | Massachusetts & Southern NH",
  description:
    "TJC Painting & Finishing provides residential painting and finish work throughout Massachusetts and southern New Hampshire, with a focus on the North Shore and Merrimack Valley.",
  path: "/service-areas",
});

const northShore = LOCATIONS.filter((_, i) => i < 10);
const merrimackValley = LOCATIONS.filter((_, i) => i >= 10);

export default function ServiceAreasPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Service Area"
            heading="Serving Massachusetts & Southern New Hampshire"
            subheading="Based on the North Shore with a focus on the North Shore and Merrimack Valley — but available throughout greater Massachusetts and into southern New Hampshire. Don't see your town? Get in touch anyway."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Regions ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* North Shore */}
            <div>
              <div className="flex items-center gap-2 mb-7">
                <MapPin size={16} className="text-powder-dark shrink-0" />
                <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500">
                  North Shore
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {northShore.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/service-areas/${loc.slug}`}
                    className="group flex items-center justify-between bg-cream hover:bg-cream-dark border border-transparent hover:border-powder rounded-sm px-4 py-3 transition-all"
                  >
                    <p className="font-sans font-semibold text-navy text-sm group-hover:text-navy-light transition-colors">
                      {loc.name}, MA
                    </p>
                    <ArrowRight size={14} className="text-slate-400 group-hover:text-navy shrink-0 ml-3 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Merrimack Valley */}
            <div>
              <div className="flex items-center gap-2 mb-7">
                <MapPin size={16} className="text-powder-dark shrink-0" />
                <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Merrimack Valley
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {merrimackValley.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/service-areas/${loc.slug}`}
                    className="group flex items-center justify-between bg-cream hover:bg-cream-dark border border-transparent hover:border-powder rounded-sm px-4 py-3 transition-all"
                  >
                    <p className="font-sans font-semibold text-navy text-sm group-hover:text-navy-light transition-colors">
                      {loc.name}, MA
                    </p>
                    <ArrowRight size={14} className="text-slate-400 group-hover:text-navy shrink-0 ml-3 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Not on the list */}
          <div className="mt-14 bg-cream-dark rounded-sm p-8 max-w-2xl mx-auto text-center">
            <p className="font-sans font-semibold text-navy mb-2">Not seeing your town?</p>
            <p className="text-slate-600 text-sm mb-5 leading-relaxed">
              The list above covers the most common areas, but the service territory extends throughout greater Massachusetts and into southern New Hampshire. Reach out — there's a good chance your project is within range.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-sm hover:bg-navy-light transition-colors text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── Services we provide ── */}
      <section className="bg-cream py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500 mb-7">
            Available Services
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.id}
                href="/services"
                className="bg-white border border-slate-100 rounded-sm p-4 text-center hover:border-powder hover:shadow-sm transition-all group"
              >
                <p className="font-sans text-xs font-semibold text-navy group-hover:text-navy-light transition-colors leading-snug">
                  {s.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
