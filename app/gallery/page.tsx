import type { Metadata } from "next";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Our Work | TJC Painting & Finishing Project Gallery",
  description:
    "Browse residential painting and finish work projects completed by TJC Painting & Finishing. Interior painting, exterior painting, trim work, deck staining, and more.",
  path: "/gallery",
});

const projects = [
  {
    id: 1,
    title: "Exterior Painting & Finish Work",
    service: "Exterior Painting",
    description: "Full exterior repaint with clean trim lines and finished details throughout. Preparation included scraping, priming, and caulking all penetrations.",
    imageUrl: "/full%20house%20repaint.jpg",
    imageAlt: "Completed exterior painting project — clean, even finish with crisp trim work throughout",
  },
  {
    id: 2,
    title: "Interior Painting — Bedroom",
    service: "Interior Painting",
    description: "Smooth wall finish, painted trim, and careful color work throughout. Two full coats with clean cut lines on all trim and ceiling.",
    imageUrl: "/bedroom%20repaint.jpg",
    imageAlt: "Freshly painted bedroom interior with smooth wall finish and clean white trim",
  },
  {
    id: 3,
    title: "Interior Painting — Kitchen",
    service: "Interior Painting",
    description: "Full kitchen interior refresh with walls, trim, and cabinet-adjacent surfaces painted to a clean, durable finish.",
    imageUrl: "/kitchen%20repaint.jpg",
    imageAlt: "Freshly painted kitchen interior with clean wall finish and white trim",
  },
  {
    id: 4,
    title: "Trim & Gable Detail Work",
    service: "Trim & Finish Work",
    description: "Detailed exterior gable trim painting with clean lines and durable finish coats on all exposed woodwork.",
    imageUrl: "/exterior%20gable%20repaint.jpg",
    imageAlt: "Detailed trim and gable exterior painting — clean finish with precise cut lines",
  },
  {
    id: 5,
    title: "Exterior Staining & Wood Finish",
    service: "Deck Staining",
    description: "Exterior wood surfaces stained and sealed for lasting color and weather protection. Clean, even application throughout.",
    imageUrl: "/exterior%20stain.jpg",
    imageAlt: "Exterior wood surfaces after professional stain application and sealing",
  },
  {
    id: 6,
    title: "Interior Painting — Accent Space",
    service: "Interior Painting",
    description: "Interior accent and bar area painted with careful color selection, clean trim work, and smooth finish coats.",
    imageUrl: "/bar%20repaint.jpg",
    imageAlt: "Interior accent space with freshly painted walls and clean trim finish",
  },
];

const categories = ["All", "Exterior Painting", "Interior Painting", "Trim & Finish Work", "Deck Staining"];

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Project Gallery"
            heading="Work We're Proud Of"
            subheading="A sample of residential painting and finish work projects."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Filter categories ── */}
      <section className="bg-cream border-b border-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap gap-2" role="list" aria-label="Project categories">
            {categories.map((cat, i) => (
              <span
                key={cat}
                role="listitem"
                className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
                  i === 0
                    ? "bg-navy text-white"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group bg-white border border-slate-100 rounded-sm overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-navy/90 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                      {project.service}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-lg text-navy mb-2 leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Like What You See?"
        subheading="Request a free estimate for your project. We'll visit your property, discuss your goals, and provide a written quote."
      />
    </>
  );
}
