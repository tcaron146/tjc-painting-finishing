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
  "Deck & Fence Staining",
  "deck-staining",
  "Professional deck and fence staining for homeowners across the North Shore and Merrimack Valley, MA. Protect outdoor wood from New England weather with the right products and proper application."
);

const included = [
  "Thorough cleaning to remove dirt, algae, and old finish",
  "Light sanding to open the wood grain and smooth rough areas",
  "Inspection for loose boards, protruding fasteners, and rot",
  "Stain application in your chosen opacity — solid, semi-transparent, or transparent",
  "Sealer application where appropriate",
  "Even coverage on all surfaces: decking, railings, balusters, stairs, and fence pickets",
];

const faqs = [
  {
    question: "How often should a deck be re-stained?",
    answer:
      "Most wood decks benefit from re-staining every two to three years, depending on the product used, wood species, sun and rain exposure, and foot traffic. Decks in full sun typically need attention sooner than shaded ones. During the estimate, the current condition is assessed and an honest recommendation is provided.",
  },
  {
    question: "What's the difference between solid and semi-transparent stain?",
    answer:
      "Solid stains provide full color coverage and hide the wood grain, similar to paint. Semi-transparent stains allow the natural grain and texture of the wood to show through while still adding color and protection. Transparent finishes are essentially clear sealers that protect without adding color. The right choice depends on the condition of the wood and your aesthetic preference.",
  },
  {
    question: "Can you stain a deck that's been previously painted?",
    answer:
      "This depends on the condition of the existing coating. In many cases, old paint or solid stain needs to be stripped before a new product can be applied properly. This is assessed during the estimate so you know upfront what's involved.",
  },
  {
    question: "Do I need to do anything to prepare for deck staining?",
    answer:
      "Cleaning and preparation are handled on-site. If you have planters, furniture, or other items on the deck, please move them off beforehand. Everything else is taken care of.",
  },
  {
    question: "Do you stain fences as well as decks?",
    answer:
      "Yes. Wood fences are handled using the same process — cleaning, light sanding where needed, and stain application. If there's both a deck and a fence, they can be taken care of in the same visit.",
  },
  {
    question: "How long should I stay off the deck after staining?",
    answer:
      "Most stains are dry to the touch within a few hours but benefit from 24 to 48 hours before heavy foot traffic. Specific guidance is provided based on the product used and weather conditions at the time.",
  },
];

export default function DeckStainingPage() {
  const relatedServices = SERVICES.filter((s) => s.id !== "deck-staining").slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Deck & Fence Staining",
              "Professional deck and fence staining for homes across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/deck-staining"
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
              { name: "Services", url: "/services/deck-staining" },
              { name: "Deck & Fence Staining", url: "/services/deck-staining" },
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
          src="/exterior%20stain.jpg"
          alt="Exterior wood surfaces after professional stain application and sealing"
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
              <li className="text-white">Deck Staining</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Deck &amp; Fence Staining for North Shore Homeowners
          </h1>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">
                Protect Your Outdoor Wood Before the Next Winter
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Unprotected wood absorbs moisture, expands and contracts
                  through freeze-thaw cycles, and eventually begins to gray,
                  crack, and splinter. A properly cleaned and stained deck or
                  fence lasts many seasons longer with the right care.
                </p>
                <p>
                  TJC Painting &amp; Finishing handles deck and fence staining
                  with the same approach: clean the wood thoroughly first —
                  removing old finish, algae, and dirt — then apply the right
                  product for the condition and species of wood.
                </p>
                <p>
                  Whether a new deck needs its first treatment, a weathered
                  fence needs to be brought back to life, or both — decks and
                  fences can be handled together in a single visit.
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
                      <CheckCircle size={16} className="text-sage-dark mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-700 leading-snug">{item}</span>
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

      {/* ── FAQ ── */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Common Questions"
            heading="Deck & Fence Staining FAQ"
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-cream-dark pb-6">
                <h3 className="font-sans font-semibold text-navy mb-2">{faq.question}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500 mb-7">Related Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((s) => (
              <Link key={s.id} href={s.href} className="bg-cream border border-slate-100 rounded-sm p-5 hover:border-powder hover:shadow-md transition-all group">
                <p className="font-sans font-semibold text-navy text-sm mb-1 group-hover:text-navy-light transition-colors">{s.name}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{s.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner heading="Ready to Restore Your Deck or Fence?" subheading="Request a free estimate — the condition of your wood gets assessed and the right approach gets recommended." />
    </>
  );
}
