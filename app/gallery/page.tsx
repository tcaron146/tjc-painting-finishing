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

type ImageItem = {
  type: "image";
  id: number;
  title: string;
  service: string;
  description: string;
  src: string;
  alt: string;
  objectPosition?: string;
};

type VideoItem = {
  type: "video";
  id: number;
  title: string;
  service: string;
  description: string;
  src: string;
};

type GalleryItem = ImageItem | VideoItem;

const items: GalleryItem[] = [
  {
    type: "image",
    id: 1,
    title: "Full Exterior Repaint",
    service: "Exterior Painting",
    description:
      "Full exterior repaint with clean trim lines and finished details throughout. Preparation included scraping, priming, and caulking all penetrations.",
    src: "/full%20house%20repaint.jpg",
    alt: "Completed exterior painting project — clean, even finish with crisp trim work throughout",
  },
  {
    type: "image",
    id: 2,
    title: "Interior Painting — Bedroom",
    service: "Interior Painting",
    description:
      "Smooth wall finish with painted trim and ceiling work throughout. Two full coats with clean cut lines on all woodwork.",
    src: "/bedroom%20repaint.jpg",
    alt: "Freshly painted bedroom with smooth wall finish, painted trim, and clean ceiling work",
    objectPosition: "top",
  },
  {
    type: "image",
    id: 3,
    title: "Trim & Gable Detail Work",
    service: "Trim & Finish Work",
    description:
      "Detailed exterior gable trim painting with clean lines and durable finish coats on all exposed woodwork.",
    src: "/exterior%20gable%20repaint.jpg",
    alt: "Detailed trim and gable exterior painting — clean finish with precise cut lines",
  },
  {
    type: "image",
    id: 4,
    title: "Exterior Staining",
    service: "Deck & Fence Staining",
    description:
      "Exterior wood surfaces stained and sealed for lasting color and weather protection.",
    src: "/exterior%20stain%202.jpg",
    alt: "Exterior wood surfaces after professional stain application",
  },
  {
    type: "image",
    id: 5,
    title: "Exterior Staining — Detail",
    service: "Deck & Fence Staining",
    description:
      "Close detail of stain work on exterior wood — even coverage with clean edges at all transitions.",
    src: "/exteriorstain3.jpg",
    alt: "Detail view of exterior stain application on wood surfaces",
  },
  {
    type: "image",
    id: 6,
    title: "Deck Restoration",
    service: "Deck & Fence Staining",
    description:
      "Deck cleaned, sanded, and stained. Before and after shows what proper prep and the right product can do.",
    src: "/deck%20before%20and%20after.jpg",
    alt: "Deck before and after professional staining — restored wood finish",
  },
  {
    type: "image",
    id: 7,
    title: "Staircase — Before",
    service: "Interior Painting",
    description: "Staircase before interior painting and finish work.",
    src: "/stairsbefore.HEIC",
    alt: "Staircase interior before painting",
  },
  {
    type: "image",
    id: 8,
    title: "Staircase — After",
    service: "Interior Painting",
    description: "Staircase after interior painting — clean finish on trim, risers, and surrounding walls.",
    src: "/stairsafter.HEIC",
    alt: "Staircase interior after painting — clean finish on trim and walls",
  },
  {
    type: "image",
    id: 9,
    title: "Interior Room — Before",
    service: "Interior Painting",
    description: "Room before interior painting.",
    src: "/roombefore1.HEIC",
    alt: "Interior room before painting",
  },
  {
    type: "image",
    id: 10,
    title: "Interior Room — After",
    service: "Interior Painting",
    description: "Room after interior painting — smooth finish with clean cut lines on trim and ceiling.",
    src: "/roomafter2.HEIC",
    alt: "Interior room after painting — smooth walls and clean trim work",
  },
  {
    // MOV files play in Safari natively. For Chrome/Firefox, convert to MP4.
    type: "video",
    id: 11,
    title: "Project Walkthrough",
    service: "Interior Painting",
    description: "Video walkthrough of a completed interior painting project.",
    src: "/IMG_2903.MOV",
  },
  {
    type: "video",
    id: 12,
    title: "Project Walkthrough",
    service: "Interior Painting",
    description: "Video walkthrough of a completed interior project.",
    src: "/IMG_2906.MOV",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Project Gallery"
            heading="Recent Work"
            subheading="A sample of residential painting and finish work projects."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-100 rounded-sm overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative overflow-hidden bg-slate-100" style={{ aspectRatio: "9/16" }}>
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className={`object-contain transition-transform duration-500 group-hover:scale-105 ${
                        item.objectPosition ? `object-${item.objectPosition}` : ""
                      }`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    // MOV: plays in Safari. Convert to MP4 for Chrome/Firefox support.
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="bg-navy/90 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                      {item.service}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-serif text-lg text-navy mb-2 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Like What You See?"
        subheading="Get in touch for a free estimate. Every estimate starts with an on-site visit."
      />
    </>
  );
}
