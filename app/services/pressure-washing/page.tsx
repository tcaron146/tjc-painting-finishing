import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Pressure Washing",
  "pressure-washing",
  "Professional pressure washing services for driveways, walkways, patios, siding, and more across the North Shore and Merrimack Valley, MA. Remove years of built-up dirt, algae, and grime."
);

const surfaces = [
  "Concrete driveways and walkways",
  "Patios and pool decks",
  "Vinyl and fiber cement siding",
  "Wood decks (prior to staining)",
  "Retaining walls and brick surfaces",
  "Fences and outbuildings",
];

const faqs = [
  {
    question: "What surfaces can be pressure washed?",
    answer:
      "Pressure washing works well on hard, durable surfaces like concrete driveways, brick, stone patios, and certain types of siding. For more delicate surfaces — like painted wood, older vinyl siding, or roofs — a soft washing approach is more appropriate and less likely to cause damage.",
  },
  {
    question: "How often should I pressure wash my driveway or walkways?",
    answer:
      "Most driveways and walkways benefit from cleaning every one to two years to remove oil stains, algae, and dirt buildup. Areas under trees or in shaded spots may need more frequent attention because organic matter accumulates faster.",
  },
  {
    question: "Can pressure washing damage my siding?",
    answer:
      "High-pressure washing can damage some types of siding if done improperly. We use the appropriate pressure settings for each surface and always direct water downward — never upward under siding seams, which can force water behind the panels. For most vinyl or fiber cement siding, we recommend soft washing instead.",
  },
  {
    question: "Should I pressure wash before painting the exterior?",
    answer:
      "Yes. Painting over a dirty surface compromises adhesion and can trap contaminants under the new finish. Pressure washing is a standard part of our exterior painting preparation process.",
  },
  {
    question: "Do you treat for algae and mildew as part of the service?",
    answer:
      "Yes. We use appropriate cleaning solutions as part of the pressure washing process to kill and remove algae, mildew, and mold from surfaces. This is especially important on north-facing or shaded areas that tend to stay damp.",
  },
];

export default function PressureWashingPage() {
  const relatedServices = SERVICES.filter((s) => s.id !== "pressure-washing").slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Pressure Washing", "Professional pressure washing for driveways, walkways, patios, and siding across the North Shore and Merrimack Valley.", "/services/pressure-washing")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services/pressure-washing" }, { name: "Pressure Washing", url: "/services/pressure-washing" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Pressure Washing</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Pressure Washing for North Shore Homes &amp; Properties
          </h1>
          <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
            Remove years of built-up dirt, algae, and grime from driveways,
            walkways, patios, and siding.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">Remove Years of Buildup in a Single Visit</h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>Driveways, walkways, and patios accumulate years of dirt, algae, motor oil, and weathering that regular rain doesn't wash away. Pressure washing removes that buildup quickly and dramatically — the difference before and after is often striking.</p>
                <p>TJC Painting &amp; Finishing provides residential pressure washing services across the North Shore and Merrimack Valley, using professional-grade equipment and appropriate cleaning solutions for each surface. We&apos;re careful about pressure settings and technique — using too much pressure on the wrong surface does more harm than good.</p>
                <p>Pressure washing is also an important step before painting, staining, or sealing any exterior surface. We include it as part of our standard preparation for exterior painting and deck staining projects.</p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">Surfaces We Clean</h3>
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
          <SectionHeader eyebrow="Common Questions" heading="Pressure Washing FAQ" align="center" headingAs="h2" />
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

      <CTABanner heading="Ready to Clean Up Your Property?" subheading="Contact us for a free estimate. Most pressure washing projects can be completed in a single day." />
    </>
  );
}
