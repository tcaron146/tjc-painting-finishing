import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowRight, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildLocationMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { LOCATIONS, SERVICES, BUSINESS } from "@/lib/constants";

interface PageProps {
  params: Promise<{ location: string }>;
}

export async function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ location: loc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { location: slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  if (!loc) return {};
  return buildLocationMetadata(loc.name, loc.slug);
}

/** Local context copy keyed by slug */
const localContext: Record<string, { intro: string; considerations: string[] }> = {
  topsfield: {
    intro:
      "Topsfield is known for its quiet, wooded character and mix of historic colonials and newer construction. Many homes in Topsfield have older wood siding that benefits from careful attention to surface preparation before exterior painting.",
    considerations: [
      "Many older colonial and cape homes with wood clapboard siding",
      "Heavy tree coverage means shaded surfaces accumulate algae faster",
      "Long winters create freeze-thaw cycles that stress exterior coatings",
      "Large lot properties often include decks, fences, and outbuildings",
    ],
  },
  boxford: {
    intro:
      "Boxford's conservation land and rural character define its residential landscape. Homes here tend to be well-maintained and often include extensive wood features — decks, fences, and sheds — that need regular attention.",
    considerations: [
      "Many large properties with significant wood outbuilding and fence work",
      "Rural setting means more exposure to moisture from surrounding woodland",
      "Older homes with original wood siding often requiring careful prep",
      "Wide range of architectural styles from antique to newer construction",
    ],
  },
  georgetown: {
    intro:
      "Georgetown is a small town with a strong New England character. The mix of antique homes and newer construction means we see a wide range of exterior conditions and material types when working in town.",
    considerations: [
      "Mix of antique and modern residential construction",
      "Some historic homes with lead paint considerations",
      "Modest lot sizes with close neighbors — job site tidiness is important",
      "Classic New England exterior color traditions",
    ],
  },
  "north-andover": {
    intro:
      "North Andover is a growing community with a diverse housing stock — from historic homes near the town center to newer developments. We work throughout North Andover on a range of residential painting and maintenance projects.",
    considerations: [
      "Wide range of home ages and styles",
      "Many newer homes with vinyl or composite siding",
      "Active housing market — many homeowners preparing to sell",
      "Established neighborhoods with high standards for curb appeal",
    ],
  },
  andover: {
    intro:
      "Andover has an established character with many classic New England homes, larger estates, and well-maintained residential neighborhoods. We work throughout Andover on interior and exterior projects of all scales.",
    considerations: [
      "Many large colonials and estates requiring comprehensive exterior work",
      "Historic homes near the academy and town center with period-appropriate details",
      "High demand for quality work from discerning homeowners",
      "Full range of wood and masonry exterior surfaces",
    ],
  },
  newburyport: {
    intro:
      "Newburyport's beautifully preserved Federal-style architecture makes it one of the most architecturally distinct communities on the North Shore. We understand the unique requirements of historic homes and are careful about color selection and surface treatment in this context.",
    considerations: [
      "Many Federal and Greek Revival homes with historic architectural details",
      "Proximity to the ocean creates additional moisture and salt air exposure",
      "Historic district considerations may apply for some properties",
      "High standard for exterior appearance maintained throughout the city",
    ],
  },
  ipswich: {
    intro:
      "Ipswich is one of Massachusetts's oldest towns, with a remarkable collection of historic homes and coastal properties. The town's character spans from antique cape-style homes to waterfront properties along the river and estuary.",
    considerations: [
      "Some of the oldest residential architecture in the region",
      "Coastal proximity means enhanced UV and salt exposure for exterior surfaces",
      "Many antique homes with original wood construction requiring sensitive prep",
      "Marshfront and waterfront properties with specific moisture conditions",
    ],
  },
  hamilton: {
    intro:
      "Hamilton is an equestrian community with large residential properties and estate homes. We handle exterior and interior projects throughout Hamilton, including the larger-scale work that comes with the town's property sizes.",
    considerations: [
      "Large properties with significant square footage of exterior surface",
      "Many estate homes with intricate trim and architectural detail",
      "Horse properties often include barns, fences, and outbuildings",
      "Rural character with significant tree and moisture exposure",
    ],
  },
  wenham: {
    intro:
      "Wenham is a small, well-maintained community with a mix of older homes and newer construction. The town's conservation areas and wooded lots mean that moisture management and algae prevention are recurring concerns for exterior maintenance.",
    considerations: [
      "Smaller community with high standards for residential appearance",
      "Wooded lots accelerate algae growth on north-facing surfaces",
      "Mix of period and newer residential construction",
      "Proximity to conservation areas creates specific moisture dynamics",
    ],
  },
  rowley: {
    intro:
      "Rowley is a coastal community with antique homes, newer developments, and properties along the marsh. The coastal influence and mix of building ages create a range of conditions we regularly work with.",
    considerations: [
      "Proximity to marsh and coast creates additional moisture exposure",
      "Antique homes with original wood siding needing careful preparation",
      "Mix of residential styles from historic to contemporary",
      "Salt air impact on exterior coatings in lower-lying areas",
    ],
  },
  essex: {
    intro:
      "Essex is a small coastal town with significant historic architecture and waterfront properties. We work carefully in Essex, respecting both the visual character of the town and the specific needs of its older homes.",
    considerations: [
      "Many antique homes with original or early replacement wood siding",
      "Waterfront and estuary properties with enhanced moisture exposure",
      "Small-town character means job site tidiness is especially visible",
      "Historic homes often require color-matching and careful trim work",
    ],
  },
  beverly: {
    intro:
      "Beverly is a coastal city with a diverse housing stock — from Victorian-era homes near the downtown to newer neighborhoods throughout. We work throughout Beverly on interior and exterior projects across the full range of residential property types.",
    considerations: [
      "Wide variety of home ages, from Victorian to contemporary",
      "Coastal properties with specific salt air and UV requirements",
      "Dense neighborhoods where job site management matters",
      "Active housing market with many pre-sale refresh projects",
    ],
  },
  danvers: {
    intro:
      "Danvers is a substantial community with established neighborhoods and a broad range of residential property types. We work throughout Danvers on painting and maintenance projects for a wide range of homeowners.",
    considerations: [
      "Broad mix of residential styles and building ages",
      "Many post-war era homes undergoing interior and exterior updates",
      "Active local community with strong referral-based reputation",
      "Proximity to Route 1 corridor means varied residential density",
    ],
  },
  newbury: {
    intro:
      "Newbury is a coastal community that includes both the historic town center and properties along Plum Island. The island and marshland areas have particular demands for exterior maintenance due to their exposure to wind, salt air, and moisture.",
    considerations: [
      "Plum Island properties require coatings rated for coastal exposure",
      "Salt air significantly accelerates paint and stain deterioration",
      "Historic properties near the town center with traditional character",
      "Elevated UV exposure in open coastal settings",
    ],
  },
  "west-newbury": {
    intro:
      "West Newbury is a quiet, rural town with historic properties and well-established residential neighborhoods. The town has a traditional New England character, with many older homes that benefit from careful exterior maintenance.",
    considerations: [
      "Rural character with heavy tree coverage and moisture exposure",
      "Many older colonials and antique homes with original wood construction",
      "Quiet community where reputation and referrals drive local business",
      "Long winters create significant exterior wear over time",
    ],
  },
  haverhill: {
    intro:
      "Haverhill is a city on the Merrimack River with a broad range of residential properties, from historic neighborhoods near the downtown to newer developments throughout. We work throughout Haverhill on a full range of interior and exterior projects.",
    considerations: [
      "Wide range of residential styles, ages, and conditions",
      "River proximity creates moisture conditions in lower-lying neighborhoods",
      "Many older homes undergoing renovation and updating",
      "Active housing market with both rental and owner-occupied properties",
    ],
  },
};

export default async function LocationPage({ params }: PageProps) {
  const { location: slug } = await params;
  const loc = LOCATIONS.find((l) => l.slug === slug);
  if (!loc) notFound();

  const context = localContext[slug] ?? {
    intro: `TJC Painting & Finishing provides professional residential painting and finish work for homeowners in ${loc.name}, MA.`,
    considerations: [
      "Full range of residential home styles",
      "New England climate demands quality exterior coatings",
      "Interior and exterior painting available",
      "Deck staining, pressure washing, and gutter cleaning also available",
    ],
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Residential Painting Services in ${loc.name}, MA`,
    description: `Professional painting and home services for homeowners in ${loc.name}, Massachusetts. Serving the North Shore and Merrimack Valley region.`,
    areaServed: {
      "@type": "City",
      name: loc.name,
      addressRegion: "MA",
      addressCountry: "US",
    },
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Service Areas", url: "/service-areas" }, { name: loc.name, url: `/service-areas/${loc.slug}` }])) }} />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/50">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">{loc.name}</li>
            </ol>
          </nav>
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={16} className="text-powder shrink-0" />
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder">
              Service Area
            </p>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-white leading-tight max-w-2xl mb-5">
            Painters in {loc.name}, MA
          </h1>
          <p className="text-white/70 text-lg max-w-xl leading-relaxed">
            Professional residential painting and home services for homeowners in {loc.name} and the surrounding area.
          </p>
        </div>
      </section>

      {/* ── Local intro ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-6 leading-tight">
                TJC Painting &amp; Finishing Serves {loc.name} Homeowners
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>{context.intro}</p>
                <p>
                  Whether you&apos;re looking to refresh your home&apos;s interior, protect the exterior before winter, or handle seasonal maintenance like gutter cleaning and pressure washing, TJC Painting &amp; Finishing provides reliable, professional service for the full range of residential needs.
                </p>
                <p>
                  We serve {loc.name} as part of our broader service territory across the North Shore and Merrimack Valley. Contact us to discuss your project and request a free estimate.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-7 py-3.5 rounded-sm hover:bg-navy-light transition-colors text-sm"
                >
                  Request a Free Estimate in {loc.name}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="bg-cream rounded-sm p-8">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-navy mb-6">
                  Local Considerations for {loc.name} Homes
                </h3>
                <ul className="space-y-3">
                  {context.considerations.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-sage-dark mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-700 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services available ── */}
      <section className="bg-cream py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={`Services in ${loc.name}`}
            heading="What We Offer"
            subheading={`TJC Painting & Finishing provides the following services to homeowners in ${loc.name}, MA.`}
            align="center"
            headingAs="h2"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="bg-white rounded-sm p-6 border border-slate-100 hover:border-powder hover:shadow-md transition-all group"
              >
                <p className="font-sans font-semibold text-navy mb-2 group-hover:text-navy-light transition-colors">
                  {s.name}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  {s.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Nearby areas ── */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-slate-500 mb-6">
            Nearby Service Areas
          </h2>
          <div className="flex flex-wrap gap-2">
            {LOCATIONS.filter((l) => l.slug !== slug)
              .slice(0, 8)
              .map((l) => (
                <Link
                  key={l.slug}
                  href={`/service-areas/${l.slug}`}
                  className="px-4 py-2 bg-cream hover:bg-cream-dark text-sm text-navy rounded-sm transition-colors"
                >
                  {l.name}, MA
                </Link>
              ))}
            <Link
              href="/service-areas"
              className="px-4 py-2 bg-cream hover:bg-cream-dark text-sm text-powder-dark font-semibold rounded-sm transition-colors"
            >
              All areas →
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        heading={`Ready to Get Started in ${loc.name}?`}
        subheading="Request a free estimate. We'll visit your property and provide a clear written quote — no pressure, no obligation."
      />
    </>
  );
}
