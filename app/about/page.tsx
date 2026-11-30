import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Shield, Users } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/metadata";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "About TJC Painting & Finishing | North Shore & Merrimack Valley MA",
  description:
    "TJC Painting & Finishing is a locally owned residential painting and home services company serving the North Shore and Merrimack Valley of Massachusetts. Learn about our approach and commitment to quality.",
  path: "/about",
});

const values = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    body: "We carry the appropriate licensing and insurance for residential painting and home services work in Massachusetts, so you're protected throughout every project.",
  },
  {
    icon: Users,
    title: "Locally Owned & Operated",
    body: "TJC Painting & Finishing is a locally owned company. That means direct accountability and a genuine stake in the quality of every project we complete.",
  },
  {
    icon: MapPin,
    title: "Deep Roots in the Region",
    body: "We work exclusively on the North Shore and Merrimack Valley, so we know the homes, the building styles, and the climate demands of this specific part of Massachusetts.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-[45vh] min-h-72 flex items-end">
        <Image
          src="/full%20house%20repaint.jpg"
          alt="Professionally painted home exterior — clean finish with crisp trim work"
          fill className="object-cover" priority sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-navy/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
            Our Company
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight">
            About TJC Painting &amp; Finishing
          </h1>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Who We Are"
                heading="A North Shore Painting Company Built on Careful Work"
                align="left"
                headingAs="h2"
              />
              <div className="mt-8 space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  TJC Painting &amp; Finishing provides professional residential
                  painting and finish work to homeowners across the North Shore
                  and Merrimack Valley of Massachusetts. We work on the full
                  range of residential projects — interior painting, exterior
                  painting, trim and finish work, deck staining, soft washing,
                  pressure washing, and gutter cleaning.
                </p>
                <p>
                  Our approach is straightforward: do the work right, communicate
                  clearly, and leave every job site better than we found it.
                  Preparation isn't something we rush through, because we know
                  the visible results only look as good as the work that happened
                  before they did.
                </p>
                <p>
                  We serve homeowners throughout the region — from Newburyport
                  and Ipswich on the coast to Andover and Haverhill in the
                  Merrimack Valley. If you're in between, there's a good chance
                  we serve your town. Feel free to get in touch.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-7 py-3.5 rounded-sm hover:bg-navy-light transition-colors text-sm"
                >
                  Request a Free Estimate
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="relative h-80 sm:h-96 rounded-sm overflow-hidden">
                <Image
                  src="/exterior%20gable%20repaint.jpg"
                  alt="Detailed exterior trim and finish work — clean lines on residential woodwork"
                  fill className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Commitment"
            heading="What You Can Count On"
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white rounded-sm p-8 border border-slate-100">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-powder/20 mb-5">
                    <Icon size={19} className="text-navy" />
                  </div>
                  <h3 className="font-sans font-semibold text-navy mb-3">{v.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Services summary ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Do"
            heading="Our Services"
            subheading="From single-room interior refreshes to full exterior repaints and seasonal maintenance."
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="bg-cream rounded-sm p-5 hover:bg-cream-dark transition-colors group"
              >
                <p className="font-sans font-semibold text-navy text-sm group-hover:text-navy-light transition-colors">
                  {s.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Have a Project in Mind?"
        subheading="Request a free estimate and we'll walk through it with you. No pressure, no obligation — just a straight conversation about your project."
      />
    </>
  );
}
