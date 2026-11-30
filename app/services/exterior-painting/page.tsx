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
  "Exterior Painting",
  "exterior-painting",
  "Professional exterior painting services for homes across the North Shore and Merrimack Valley, MA. Proper surface prep, premium exterior coatings, and results built to handle New England weather."
);

const included = [
  "Full exterior surface inspection and assessment",
  "Power washing and surface preparation",
  "Scraping, sanding, and spot priming of deteriorated areas",
  "Caulking of gaps, cracks, and penetrations",
  "Two coats of premium exterior paint or stain",
  "Trim, windows, doors, and shutters painted to match",
  "Site cleanup including drop cloth and debris removal",
];

const benefits = [
  {
    title: "New England Weather Demands More",
    body: "Freeze-thaw cycles, humidity, and intense UV exposure put more stress on exterior coatings than most climates. Paints and primers used are formulated specifically for cold-weather performance and long-term adhesion.",
  },
  {
    title: "Preparation Is Everything Outside",
    body: "Failing paint needs to come off before new paint goes on. Deteriorated areas are scraped, sanded, and primed properly — because painting over a bad surface just delays the problem.",
  },
  {
    title: "Protection Beyond Appearance",
    body: "Exterior paint isn't just cosmetic — it's your home's first line of defense against moisture intrusion, wood rot, and long-term structural damage. Properly applied coatings protect your investment.",
  },
  {
    title: "Timing and Conditions Matter",
    body: "Exterior projects are scheduled when temperature and humidity conditions are right for the product being applied. No painting happens if the forecast is unfavorable — doing it wrong just means doing it again sooner.",
  },
];

const faqs = [
  {
    question: "What's the best time of year for exterior painting in Massachusetts?",
    answer:
      "Late spring through early fall generally offers the best conditions — consistent temperatures above 50°F and low humidity. Work can happen earlier or later in the season with the right materials and conditions. No painting happens if the forecast is unfavorable.",
  },
  {
    question: "How often does a home's exterior need to be repainted?",
    answer:
      "Most homes need exterior paint every seven to ten years, though wood-sided homes or those in harsh exposures may need attention sooner. During the estimate walk-through, areas that need extra preparation are identified and you'll get an honest assessment of what's needed.",
  },
  {
    question: "Do you pressure wash before painting?",
    answer:
      "Yes. The exterior is cleaned thoroughly before any paint goes on. Painting over dirt, mildew, or chalk is one of the fastest ways to cause premature paint failure.",
  },
  {
    question: "Can you match the existing color of my house?",
    answer:
      "In most cases, yes. Working from a paint specification, taking a sample to a paint store for matching, or helping choose something new are all options depending on what you need.",
  },
  {
    question: "Do I need to be home during exterior painting?",
    answer:
      "Not necessarily. As long as there is access to the perimeter of the home, most exterior projects can proceed without anyone present. Updates are provided throughout, and you'll be contacted when any decisions are needed.",
  },
];

export default function ExteriorPaintingPage() {
  const relatedServices = SERVICES.filter(
    (s) => s.id !== "exterior-painting"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Exterior Painting",
              "Professional exterior painting services for homes across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/exterior-painting"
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
              { name: "Services", url: "/services/exterior-painting" },
              { name: "Exterior Painting", url: "/services/exterior-painting" },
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
          src="/full%20house%20repaint.jpg"
          alt="Professionally painted home exterior — clean, even finish with crisp trim work throughout"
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
              <li className="text-white">Exterior Painting</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Exterior Painting for North Shore & Merrimack Valley Homes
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
                Exterior Painting Built to Last Through New England Winters
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Your home's exterior takes a beating every year — sun, rain,
                  freezing temperatures, and humidity all work against the
                  coating on your siding and trim. When paint starts to fail, it
                  isn't just an aesthetic problem. Cracking, peeling, and gaps in
                  the film allow moisture to work its way into the wood
                  underneath.
                </p>
                <p>
                  TJC Painting &amp; Finishing approaches exterior projects with
                  the depth of preparation they require. No shortcuts on washing,
                  scraping, or priming — those steps are what determine whether
                  a paint job lasts three years or ten.
                </p>
                <p>
                  From Cape Cod cottages to large colonials, the full range of
                  residential properties across the North Shore and Merrimack
                  Valley is covered — with materials and methods tailored to the
                  specific demands of each home.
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
            eyebrow="Why It Matters"
            heading="Exterior Painting Done Right"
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
            heading="Exterior Painting FAQ"
            align="center"
            headingAs="h2"
          />
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-slate-100 pb-6">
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
        heading="Ready for a Fresh Exterior?"
        subheading="Request a free estimate — every estimate includes an exterior assessment, a discussion of options, and a clear written quote."
      />
    </>
  );
}
