import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildServiceMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = buildServiceMetadata(
  "Gutter Cleaning",
  "gutter-cleaning",
  "Professional gutter cleaning services for homeowners across the North Shore and Merrimack Valley, MA. Keep gutters clear and protect your home from water damage."
);

const included = [
  "Removal of leaves, debris, and obstructions from gutters",
  "Downspout flushing to verify proper drainage",
  "Ground-level debris cleanup",
  "Visual inspection of gutter condition and attachment",
  "Report on any visible damage or concerns",
];

const faqs = [
  {
    question: "How often should gutters be cleaned?",
    answer:
      "Most homes in the North Shore benefit from gutter cleaning twice a year — once in late spring after tree pollen and seed pods have cleared, and once in late fall after the leaves have come down. Homes surrounded by pine trees may need more frequent attention because pine needles drop year-round and compact inside gutters more densely than leaf debris.",
  },
  {
    question: "What happens if I don't clean my gutters?",
    answer:
      "Clogged gutters can't channel water away from your home properly. Water overflows at the gutters and falls directly against your foundation, fascia boards, and siding rather than being directed through downspouts away from the house. Over time this causes wood rot, foundation issues, and damage to landscaping.",
  },
  {
    question: "Do you clean gutters in fall specifically?",
    answer:
      "Yes. Fall gutter cleaning — after leaves are mostly down but before hard freezes — is one of the most important maintenance tasks for a New England home. Ice dams are more likely to form when gutters are packed with leaves and can't drain, adding additional weight and potential damage.",
  },
  {
    question: "Do you check for damage while cleaning?",
    answer:
      "Yes. We'll note any visible issues with gutter attachment, seams, or pitch while we're working and report those back to you. We're not a gutter repair company, but we'll make you aware of anything that looks like it needs attention.",
  },
  {
    question: "Can you clean gutters if I have gutter guards?",
    answer:
      "It depends on the type. Some gutter guard systems can be opened or removed temporarily for cleaning. Others require specialized access. Tell us what system you have and we'll let you know what's involved.",
  },
];

export default function GutterCleaningPage() {
  const relatedServices = SERVICES.filter((s) => s.id !== "gutter-cleaning").slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Gutter Cleaning", "Professional gutter cleaning to protect homes from water damage across the North Shore and Merrimack Valley.", "/services/gutter-cleaning")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services/gutter-cleaning" }, { name: "Gutter Cleaning", url: "/services/gutter-cleaning" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white">Gutter Cleaning</li>
            </ol>
          </nav>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
            Residential Services
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl">
            Gutter Cleaning for North Shore &amp; Merrimack Valley Homes
          </h1>
          <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
            Keep gutters flowing freely and protect your home from water damage
            every season.
          </p>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">Keep Your Gutters Clear Before Problems Start</h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>Gutters are easy to overlook until they fail — and by then, the damage is often already done. Clogged gutters overflow during heavy rain, sending water down your fascia boards, siding, and foundation rather than through the downspouts that direct it away from your home.</p>
                <p>In New England, the fall leaf drop and spring seed release make regular gutter maintenance more important than in many other parts of the country. Pine trees, oaks, and maples shed heavily and pack gutters densely enough that even a moderate rain can cause overflow.</p>
                <p>TJC Painting &amp; Finishing provides residential gutter cleaning as a standalone service or bundled with other seasonal maintenance. It&apos;s a small investment that protects a large one.</p>
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">What's Included</h3>
                <ul className="space-y-3">
                  {included.map((item) => (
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
          <SectionHeader eyebrow="Common Questions" heading="Gutter Cleaning FAQ" align="center" headingAs="h2" />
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

      <CTABanner heading="Protect Your Home This Season" subheading="Schedule gutter cleaning before the heavy rains or leaf season arrives. Contact us for a quick estimate." />
    </>
  );
}
