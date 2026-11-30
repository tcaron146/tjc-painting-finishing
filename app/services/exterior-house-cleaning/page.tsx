import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Exterior House Cleaning",
  "exterior-house-cleaning",
  "Professional exterior house cleaning for homes across the North Shore and Merrimack Valley, MA. Remove dirt, algae, and buildup to restore curb appeal or prepare surfaces for painting."
);

const included = [
  "Full exterior surface inspection prior to cleaning",
  "Removal of dirt, algae, mildew, and environmental buildup",
  "Appropriate pressure or soft-wash method based on surface type",
  "Safe cleaning agents where needed for organic growth",
  "Rinse and cleanup of surrounding areas",
  "Post-cleaning walkthrough to confirm results",
];

const benefits = [
  {
    title: "Prep Work Before Painting",
    body: "A clean surface is the foundation of any quality paint job. Paint applied over dirt, chalking, or mildew won't bond properly and will fail early. We clean before we coat — every time.",
  },
  {
    title: "Right Method for the Surface",
    body: "Not every surface should be hit with high pressure. Vinyl siding, wood, and older painted surfaces require a lower-pressure approach to avoid damage. We use the right method for each material.",
  },
  {
    title: "Curb Appeal Without a Full Repaint",
    body: "Sometimes a thorough cleaning is all a home needs to look significantly better. Years of grime and green algae can make a sound paint job look worn. A cleaning can extend the life of your current finish.",
  },
  {
    title: "Part of a Larger Painting Project",
    body: "If you're planning an exterior paint job, we can handle the cleaning as part of the same project — one crew, one schedule, and prep work you can trust was done correctly.",
  },
];

const faqs = [
  {
    question: "What is exterior house cleaning?",
    answer:
      "Exterior house cleaning involves washing the outside surfaces of your home — siding, trim, soffits, and other painted or coated surfaces — to remove accumulated dirt, algae, mildew, and environmental staining. We use pressure washing or soft washing depending on what the surfaces require.",
  },
  {
    question: "How is this different from pressure washing?",
    answer:
      "Pressure washing uses high-pressure water to remove heavy buildup from hard surfaces like driveways and walkways. Exterior house cleaning may use lower pressure (soft washing) on more delicate surfaces like wood or vinyl siding, often combined with appropriate cleaning solutions to treat organic growth.",
  },
  {
    question: "Should I clean my house before painting?",
    answer:
      "Yes — always. Paint applied over dirty or contaminated surfaces won't adhere properly and will fail faster than it should. Cleaning is a standard part of any responsible exterior painting preparation.",
  },
  {
    question: "Will cleaning remove all the algae and green staining?",
    answer:
      "In most cases, yes. Algae and mildew staining responds well to the right cleaning agents combined with appropriate water pressure. Some older or deeply set staining may require more than one pass, which we'll note during the initial assessment.",
  },
  {
    question: "Do I need to be home during the cleaning?",
    answer:
      "Not necessarily. We ask that windows be closed and that any pets or children stay away from the work area while cleaning is in progress. Beyond that, most homeowners don't need to be present.",
  },
];

export default function ExteriorHouseCleaningPage() {
  const relatedServices = SERVICES.filter(
    (s) => s.id !== "exterior-house-cleaning"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Exterior House Cleaning",
              "Professional exterior house cleaning for residential properties across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/exterior-house-cleaning"
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Services", url: "/services/exterior-house-cleaning" },
              { name: "Exterior House Cleaning", url: "/services/exterior-house-cleaning" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      {/* ── Hero — no unique photo for this service; use a solid navy band ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Exterior House Cleaning</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Exterior House Cleaning for North Shore Homes
          </h1>
          <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
            Remove years of built-up dirt, algae, and grime — to restore curb
            appeal or prepare your home for a fresh coat of paint.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-navy font-semibold px-7 py-3.5 rounded-sm hover:bg-cream transition-colors text-sm"
            >
              Request a Free Estimate
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder-dark mb-4">
                What to Expect
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">
                A Cleaner Exterior, Properly Done
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Exterior surfaces accumulate dirt, algae, mildew, and
                  oxidation over time — especially in New England, where damp
                  springs and humid summers encourage organic growth. That
                  buildup affects both the appearance of your home and the
                  performance of any paint or finish applied over it.
                </p>
                <p>
                  TJC Painting &amp; Finishing provides exterior house cleaning as
                  a standalone service and as part of any exterior painting
                  project. We use the method appropriate for each surface — high
                  pressure where it&apos;s warranted, low-pressure soft washing where
                  it isn&apos;t — and we use cleaning solutions that treat algae and
                  mildew at the source rather than just rinsing them temporarily.
                </p>
                <p>
                  Whether your goal is a cleaner-looking home today or proper
                  prep work before a repaint, we approach it the same way: take
                  the time, use the right process, and do it correctly.
                </p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle
                        size={16}
                        className="text-sage-dark mt-0.5 shrink-0"
                      />
                      <span className="text-sm text-slate-700 leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-cream-dark">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-sm hover:bg-navy-light transition-colors text-sm"
                  >
                    Request a Free Estimate
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Approach"
            heading="Why Proper Cleaning Matters"
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-sm p-7 border border-slate-100">
                <h3 className="font-sans font-semibold text-navy mb-3">
                  {b.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Common Questions"
            heading="Exterior House Cleaning FAQ"
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="border-b border-slate-100 pb-6"
              >
                <h3 className="font-sans font-semibold text-navy mb-2">
                  {faq.question}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related services ── */}
      <section className="bg-cream py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500 mb-7">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="bg-white border border-slate-100 rounded-sm p-5 hover:border-powder hover:shadow-md transition-all group"
              >
                <p className="font-sans font-semibold text-navy text-sm mb-1 group-hover:text-navy-light transition-colors">
                  {s.name}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {s.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready for a Cleaner Exterior?"
        subheading="Request a free estimate — we'll assess your home and recommend the right cleaning approach."
      />
    </>
  );
}
