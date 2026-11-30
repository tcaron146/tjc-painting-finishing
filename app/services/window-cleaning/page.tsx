import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Window Cleaning",
  "window-cleaning",
  "Professional interior and exterior window cleaning for homes across the North Shore and Merrimack Valley, MA. Streak-free results on every pane."
);

const included = [
  "Interior and exterior glass cleaned on every window",
  "Sills and frames wiped down",
  "Streak-free finish using professional-grade squeegees and solution",
  "Cleanup of any drips on sills or surrounding trim",
];

const benefits = [
  {
    title: "Part of a Paint Project or On Its Own",
    body: "Window cleaning pairs naturally with exterior painting — fresh paint looks significantly better alongside clean glass. Both can be coordinated in a single visit, or windows can be handled as a standalone service.",
  },
  {
    title: "Interior and Exterior in One Visit",
    body: "Both sides of every window are cleaned — no clean outsides with smudged insides, or the other way around. One visit covers everything.",
  },
  {
    title: "Streak-Free Results",
    body: "Professional squeegees and cleaning solution — not paper towels and spray bottles. The difference in the finished result is obvious.",
  },
];

const faqs = [
  {
    question: "Do you clean both the inside and outside of windows?",
    answer:
      "Yes. Standard service covers both interior and exterior glass, as well as sills and frames. If only exterior cleaning is needed — for example, as part of a painting project prep — the scope can be limited to that.",
  },
  {
    question: "How often should windows be professionally cleaned?",
    answer:
      "Most homeowners find once or twice a year is sufficient — typically in spring after pollen season and in fall before winter. Homes near the coast or with heavy tree cover may benefit from more frequent cleaning.",
  },
  {
    question: "Can you clean windows on upper floors?",
    answer:
      "Yes, depending on the height and access. Windows accessible by ladder are handled for most residential properties. For very tall or awkward-access windows, this is assessed during the estimate.",
  },
  {
    question: "Should I clean my windows before exterior painting?",
    answer:
      "It's good practice. Clean glass makes it easier to see the condition of the surrounding trim and frames, and it means newly painted trim won't be immediately adjacent to dirty glass.",
  },
];

export default function WindowCleaningPage() {
  const relatedServices = SERVICES.filter(
    (s) => s.id !== "window-cleaning"
  ).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema(
              "Window Cleaning",
              "Professional interior and exterior window cleaning for residential properties across the North Shore and Merrimack Valley of Massachusetts.",
              "/services/window-cleaning"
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
              { name: "Services", url: "/services/window-cleaning" },
              { name: "Window Cleaning", url: "/services/window-cleaning" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Window Cleaning</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Window Cleaning for North Shore Homes
          </h1>
          <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
            Interior and exterior window cleaning — streak-free results on
            every pane, sills and frames included.
          </p>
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
                Clean Windows, Inside and Out
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  Windows are one of those things that are easy to let slide
                  until you notice them — and once you do, it&apos;s hard to unsee.
                  Pollen, hard water stains, dust, and general environmental
                  buildup make glass look dull and reduce the amount of light
                  coming into the house.
                </p>
                <p>
                  TJC Painting &amp; Finishing provides professional window
                  cleaning as a standalone service and as a natural complement
                  to any exterior painting or washing project. Both sides of
                  every window are cleaned, sills and frames wiped down, all in
                  one visit.
                </p>
                <p>
                  Whether getting ready to list a home, wanting clean windows
                  heading into fall, or finishing up an exterior painting
                  project, it can all be taken care of.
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
            heading="The Approach"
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
            heading="Window Cleaning FAQ"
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
        heading="Ready for Cleaner Windows?"
        subheading="Request a free estimate — every estimate includes an assessment of your home and a clear picture of what's involved."
      />
    </>
  );
}
