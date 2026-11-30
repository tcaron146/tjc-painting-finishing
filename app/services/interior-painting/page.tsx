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
  "Interior Painting",
  "interior-painting",
  "Professional interior painting services for homeowners across the North Shore and Merrimack Valley, MA. Careful preparation, premium paints, and clean, precise results."
);

const included = [
  "Furniture moving and surface protection with drop cloths",
  "Thorough surface preparation: cleaning, sanding, and patching",
  "Primer application where needed for adhesion and coverage",
  "Two coats of premium paint in your chosen color",
  "Clean, crisp trim and ceiling work",
  "Thorough cleanup and furniture replacement",
];

const benefits = [
  {
    title: "Proper Prep Work",
    body: "The difference between a paint job that lasts five years and one that lasts fifteen is preparation. We fill nail holes, sand glossy surfaces, and prime bare spots before color goes on.",
  },
  {
    title: "Premium Paint Selection",
    body: "We work with high-quality interior paints that go on smoothly, hold their color, and stand up to cleaning. We're happy to provide color consultation if you're still choosing.",
  },
  {
    title: "Protection Throughout",
    body: "Your floors, furniture, and trim are carefully covered before we start. We take the time to mask edges and work precisely — so cleanup is straightforward and nothing gets damaged.",
  },
  {
    title: "Consistent Results",
    body: "Whether it's a single room or a whole-house refresh, we maintain the same standard of care throughout. Every room gets the same attention to detail.",
  },
];

const faqs = [
  {
    question: "How long does interior painting typically take?",
    answer:
      "Most single rooms can be painted in one to two days once preparation is complete. A full interior — multiple rooms, ceilings, and trim — typically takes three to five days depending on the size of your home and scope of work. We'll give you a specific timeline with your estimate.",
  },
  {
    question: "Do you move furniture?",
    answer:
      "We move smaller furniture pieces and cover everything with drop cloths. For large items like pianos or built-ins, we ask that those be moved in advance if possible. We'll discuss the specifics of your space during the estimate.",
  },
  {
    question: "What paint brands do you use?",
    answer:
      "We work with premium paint lines that provide good coverage, durability, and color accuracy. We can discuss options with you at the estimate stage and are happy to work with paint you've already purchased.",
  },
  {
    question: "Should I be home during the painting?",
    answer:
      "You're welcome to be home, but it's not required once we've walked through the scope together. Many homeowners leave us access and we keep them updated throughout the day.",
  },
  {
    question: "How soon can I use the room after painting?",
    answer:
      "Most interior paints are dry to the touch within two hours and ready for light use in four to six hours. We recommend waiting 24 hours before moving furniture back and 30 days before washing painted surfaces with anything beyond a damp cloth.",
  },
];

export default function InteriorPaintingPage() {
  const relatedServices = SERVICES.filter(
    (s) => s.id !== "interior-painting"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Interior Painting",
              "Professional interior painting services for homes across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/interior-painting"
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
              { name: "Services", url: "/services/interior-painting" },
              { name: "Interior Painting", url: "/services/interior-painting" },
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
          src="/bedroom%20repaint.jpg"
          alt="Freshly painted bedroom interior with smooth wall finish and clean white trim"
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
              <li className="text-white">Interior Painting</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Interior Painting for North Shore Homes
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
                Professional Interior Painting, Start to Finish
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Interior painting is one of the most cost-effective ways to
                  refresh a home — but only when it's done with care. Rushed prep
                  work shows, uneven coverage is obvious in natural light, and
                  poor cutting leaves a finish that never quite looks right.
                </p>
                <p>
                  TJC Painting &amp; Finishing approaches every interior project
                  with the kind of attention that makes the results look
                  genuinely professional. That means thorough surface preparation, clean
                  masking, and two full coats of paint in every area — not just
                  the visible ones.
                </p>
                <p>
                  Whether you're refreshing a single room before listing a home,
                  repainting after a renovation, or finally tackling that project
                  you've been putting off, we'll work with you to understand what
                  you want and deliver results that feel right for your home.
                </p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">
                  What's Included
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
            heading="Why the Process Matters"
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
            heading="Interior Painting FAQ"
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
        heading="Ready to Refresh Your Interior?"
        subheading="Request a free estimate and we'll walk through the project with you — no pressure, no obligation."
      />
    </>
  );
}
