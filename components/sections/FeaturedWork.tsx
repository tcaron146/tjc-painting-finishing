import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

/**
 * Portfolio images from public/ — real project photography.
 * Captions focus on the work itself, not geographic location.
 */
const projects = [
  {
    id: 1,
    title: "Exterior Painting & Finish Work",
    description: "Full exterior repaint with clean trim lines and finished details throughout.",
    imageUrl: "/full%20house%20repaint.jpg",
    imageAlt: "Completed exterior painting project — clean, even finish with crisp trim work throughout",
    tag: "Exterior Painting",
    featured: true,
  },
  {
    id: 2,
    title: "Interior Painting — Bedroom",
    description: "Smooth wall finish, painted trim, and careful color work throughout the room.",
    imageUrl: "/bedroom%20repaint.jpg",
    imageAlt: "Freshly painted bedroom interior with smooth wall finish and clean white trim",
    tag: "Interior Painting",
    featured: false,
  },
  {
    id: 3,
    title: "Trim & Gable Detail Work",
    description: "Detailed exterior gable trim painting with clean lines and durable finish coats.",
    imageUrl: "/gable%20repaint.jpg",
    imageAlt: "Detailed trim and gable exterior painting — clean finish with precise cut lines",
    tag: "Trim & Finish Work",
    featured: false,
  },
  {
    id: 4,
    title: "Exterior Staining & Wood Finish",
    description: "Exterior wood surfaces stained and sealed for lasting color and weather protection.",
    imageUrl: "/exterior%20stain.jpg",
    imageAlt: "Exterior wood surfaces after professional stain application and sealing",
    tag: "Deck Staining",
    featured: false,
  },
];

export default function FeaturedWork() {
  return (
    <section
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Recent Projects"
            heading="Work We're Proud Of"
            subheading="A sample of residential painting and finish work projects."
            align="left"
            headingAs="h2"
          />
          <Link
            href="/gallery"
            className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-navy-light transition-colors"
            aria-label="View all project photos in our gallery"
          >
            View full gallery <ArrowRight size={14} />
          </Link>
        </div>

        {/* ── Asymmetric 2-column grid: large feature + 3 smaller ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Featured large card */}
          <div className="sm:col-span-2 lg:col-span-2 group relative overflow-hidden rounded-sm bg-slate-100 aspect-[4/3]">
            <Image
              src={projects[0].imageUrl}
              alt={projects[0].imageAlt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 66vw"
              quality={85}
            />
            <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all duration-300 flex items-end">
              <div className="p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="inline-block bg-powder text-navy text-xs font-semibold px-2.5 py-1 rounded-sm mb-2">
                  {projects[0].tag}
                </span>
                <p className="text-white font-semibold leading-snug">
                  {projects[0].title}
                </p>
              </div>
            </div>
          </div>

          {/* Three smaller cards */}
          {projects.slice(1).map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-sm bg-slate-100 aspect-[4/3]"
            >
              <Image
                src={project.imageUrl}
                alt={project.imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={85}
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all duration-300 flex items-end">
                <div className="p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block bg-powder text-navy text-xs font-semibold px-2.5 py-1 rounded-sm mb-2">
                    {project.tag}
                  </span>
                  <p className="text-white text-sm font-semibold leading-snug">
                    {project.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View gallery CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border-2 border-navy text-navy font-semibold px-7 py-3.5 rounded-sm hover:bg-navy hover:text-white transition-colors text-sm"
          >
            View Full Portfolio
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
