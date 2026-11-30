import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Soft Washing",
  "soft-washing",
  "Professional soft washing services for roofs, vinyl siding, and delicate exterior surfaces across the North Shore and Merrimack Valley, MA. Low-pressure cleaning that's safe for your home."
);

const surfaces = [
  "Asphalt shingle and architectural roofs",
  "Vinyl and aluminum siding",
  "Cedar shake and wood shingles",
  "Painted and stucco surfaces",
  "Screen enclosures and pool cages",
  "Low-angle roofs and dormers",
];

const faqs = [
  {
    question: "What is soft washing and how is it different from pressure washing?",
    answer:
      "Soft washing uses lower water pressure combined with cleaning solutions to break down and remove algae, mildew, lichen, and dirt. Because the pressure is much lower than traditional pressure washing, it's safe for surfaces that could be damaged by high-pressure water — roofs, older siding, and painted wood surfaces in particular. The cleaning agents do the work, not the force.",
  },
  {
    question: "Is soft washing safe for my roof?",
    answer:
      "Yes. In fact, soft washing is the recommended method for cleaning asphalt shingle roofs. High-pressure washing can remove granules from shingles and reduce their lifespan. Soft washing removes algae, moss, and lichen without damaging the shingles themselves.",
  },
  {
    question: "What causes the dark streaks on my roof?",
    answer:
      "Those dark streaks are almost always Gloeocapsa magma, a type of algae that feeds on the limestone filler in asphalt shingles. It spreads from one shingle to the next and, over time, affects the appearance and performance of your roof. Soft washing removes it effectively.",
  },
  {
    question: "How long do soft washing results last?",
    answer:
      "Results typically last one to three years depending on your property's conditions — surrounding trees, shade, and humidity all affect how quickly organic growth returns. A maintenance schedule can be discussed if you'd like to stay ahead of buildup.",
  },
  {
    question: "Is the cleaning solution safe for my plants and landscaping?",
    answer:
      "Precautions are taken to protect surrounding vegetation before work begins. Plantings are pre-wetted, appropriate concentrations are used, and surfaces are rinsed thoroughly after treatment. Properly applied, the solutions used should not harm established landscaping.",
  },
];

export default function SoftWashingPage() {
  const relatedServices = SERVICES.filter((s) => s.id !== "soft-washing").slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Soft Washing", "Professional low-pressure soft washing for roofs, siding, and delicate exterior surfaces across the North Shore and Merrimack Valley.", "/services/soft-washing")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services/soft-washing" }, { name: "Soft Washing", url: "/services/soft-washing" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Soft Washing</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Soft Washing for Roofs, Siding &amp; Delicate Surfaces
          </h1>
          <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
            Safe, low-pressure exterior cleaning that removes algae, mildew, and
            buildup without damaging sensitive surfaces.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">The Right Cleaning Method for Sensitive Surfaces</h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>Not every surface can handle high-pressure water. Asphalt shingle roofs, older vinyl siding, painted wood, and cedar shakes need a gentler approach — one that removes algae, mildew, and dirt without causing damage.</p>
                <p>Soft washing accomplishes this by using low water pressure combined with biodegradable cleaning solutions. The chemistry does the cleaning work instead of water force, leaving surfaces clean and without the risk of stripped paint, cracked shingles, or water intrusion behind siding panels.</p>
                <p>TJC Painting &amp; Finishing provides soft washing services for North Shore and Merrimack Valley homeowners who want to restore the appearance of their home&apos;s exterior safely and effectively — without the risks that come from improper high-pressure cleaning.</p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">Surfaces Soft Washed</h3>
                <ul className="space-y-3">
                  {surfaces.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-sage-dark mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-700 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-cream-dark">
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-sm hover:bg-navy-light transition-colors text-sm">
                    Request a Free Estimate <ArrowRight size={14} />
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
          <SectionHeader eyebrow="Common Questions" heading="Soft Washing FAQ" align="center" headingAs="h2" />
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

      <CTABanner heading="Safe Cleaning for Your Home's Exterior" subheading="Get in touch for a free estimate — surfaces are assessed and the right approach recommended for your home." />
    </>
  );
}
