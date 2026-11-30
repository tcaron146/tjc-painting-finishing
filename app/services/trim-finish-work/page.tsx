import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Trim & Finish Work",
  "trim-finish-work",
  "Professional trim painting and finish work for homes across the North Shore and Merrimack Valley, MA. Detailed woodwork, clean cut lines, and durable finish coats that elevate the final result."
);

const included = [
  "Full surface preparation: sanding, cleaning, and spot priming",
  "Careful masking of adjacent surfaces and floors",
  "Primer coat on bare or repaired wood",
  "Two finish coats for a smooth, durable surface",
  "Clean cut lines at walls, ceilings, and floors",
  "Thorough cleanup throughout and at job completion",
];

const benefits = [
  {
    title: "Trim Work Is Where Quality Shows",
    body: "Walls are easy to cover, but trim reveals skill. Brush marks, uneven edges, and sloppy cuts are immediately visible — especially in natural light. Every edge gets the time it needs.",
  },
  {
    title: "Proper Prep on Wood Surfaces",
    body: "Wood trim requires specific prep: sanding glossy surfaces, filling nail holes and cracks, and applying primer where the existing finish has worn. No steps are skipped that affect how the topcoat bonds.",
  },
  {
    title: "Interior and Exterior",
    body: "Whether it's baseboards and door casings inside, or gable trim and fascia boards outside, the same care applies. Exterior trim gets products formulated for UV exposure and moisture resistance.",
  },
  {
    title: "Part of a Larger Project or on Its Own",
    body: "Trim work is handled as part of a full interior or exterior painting project, or as a standalone service when woodwork is the only thing that needs attention. Either way, the finished quality is the same.",
  },
];

const faqs = [
  {
    question: "What counts as trim and finish work?",
    answer:
      "Trim includes baseboards, door and window casings, crown molding, chair rail, wainscoting, and any painted woodwork along walls, ceilings, and floors. Exterior trim includes fascia boards, soffits, corner boards, gable trim, shutters, and similar detail work.",
  },
  {
    question: "Do you do trim work separately from wall painting?",
    answer:
      "Yes. If your walls are in good shape but the trim looks worn, chipped, or yellowed, we can focus on just the trim and woodwork. We'll assess whether a full repaint or selective work makes more sense for your situation.",
  },
  {
    question: "What sheen level do you recommend for trim?",
    answer:
      "Semi-gloss is the most common choice for trim — it's durable, easy to clean, and provides a clean contrast against flat or eggshell walls. Satin is a softer option that's also popular. We'll discuss options during the estimate.",
  },
  {
    question: "How do you handle trim with existing chips or peeling paint?",
    answer:
      "Chipped or peeling trim needs to be scraped, sanded smooth, and primed before finishing. Skipping that step produces a result that looks patchy within months. We factor this prep into the estimate so you know upfront what the work involves.",
  },
  {
    question: "Can you match existing paint colors on trim?",
    answer:
      "In most cases, yes. If you have the original paint brand and color code, that simplifies things. If not, we can often get a close match from a paint chip or a sample pulled from an inconspicuous area.",
  },
];

export default function TrimFinishWorkPage() {
  const relatedServices = SERVICES.filter(
    (s) => s.id !== "trim-finish-work"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Trim & Finish Work",
              "Professional trim painting and detailed finish work for residential properties across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/trim-finish-work"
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
              { name: "Services", url: "/services/trim-finish-work" },
              { name: "Trim & Finish Work", url: "/services/trim-finish-work" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      {/* ── Hero ── */}
      <section className="relative h-[55vh] min-h-80 flex items-end">
        <Image
          src="/exterior%20gable%20repaint.jpg"
          alt="Detailed exterior trim and gable paint work — clean finish lines on residential woodwork"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-navy/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Trim &amp; Finish Work</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Trim &amp; Finish Work for North Shore Homes
          </h1>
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
                The Detail Work That Defines the Final Result
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Anyone can roll a wall. The work that separates a professional
                  paint job from an average one is in the trim — how cleanly the
                  lines are cut, how smoothly the brush strokes lay down, and
                  whether the finish looks consistent in every kind of light.
                </p>
                <p>
                  TJC Painting &amp; Finishing takes trim and finish work
                  seriously because it&apos;s where the difference in quality is most
                  visible. Interior trim — baseboards, door casings, crown
                  molding — and exterior detail work like gable trim, fascia, and
                  corner boards all require patience, proper prep, and the right
                  tools.
                </p>
                <p>
                  Whether trim work is part of a larger interior or exterior
                  painting project, or worn woodwork just needs refreshing
                  without touching the walls, it can be handled either way.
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
            heading="Why Trim Work Requires Real Craft"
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
            heading="Trim & Finish Work FAQ"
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
        heading="Ready to Get the Details Right?"
        subheading="Request a free estimate — every estimate includes a walk-through of the trim and finish work the project needs."
      />
    </>
  );
}
