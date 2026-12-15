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
  id: string;
  title: string;
  service: string;
  description: string;
  src: string;
  alt: string;
  objectPosition?: string;
};

type VideoItem = {
  type: "video";
  id: string;
  title: string;
  service: string;
  description: string;
  src: string;
};

type BeforeAfterItem = {
  type: "beforeAfter";
  id: string;
  title: string;
  service: string;
  description: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

type GalleryItem = ImageItem | VideoItem | BeforeAfterItem;

const items: GalleryItem[] = [
  {
    type: "image",
    id: "1",
    title: "Full Interior Repaint",
    service: "Interior Painting",
    description:
      "Full interior repaint with clean trim lines and finished details throughout. Preparation included scraping, priming, and caulking all penetrations.",
    src: "/full%20house%20repaint.jpg",
    alt: "Completed interior painting project — clean, even finish with crisp trim work throughout",
  },
  {
    type: "image",
    id: "3",
    title: "Trim & Gable Detail Work",
    service: "Trim & Finish Work",
    description:
      "Detailed exterior gable trim painting with clean lines and durable finish coats on all exposed woodwork.",
    src: "/exterior%20gable%20repaint.jpg",
    alt: "Detailed trim and gable exterior painting — clean finish with precise cut lines",
  },
  {
    type: "image",
    id: "4",
    title: "Exterior Staining",
    service: "Deck & Fence Staining",
    description:
      "Exterior wood surfaces stained and sealed for lasting color and weather protection.",
    src: "/exterior%20stain%202.jpg",
    alt: "Exterior wood surfaces after professional stain application",
  },
  {
    type: "image",
    id: "5",
    title: "Exterior Staining — Detail",
    service: "Deck & Fence Staining",
    description:
      "Close detail of stain work on exterior wood — even coverage with clean edges at all transitions.",
    src: "/exteriorstain3.jpg",
    alt: "Detail view of exterior stain application on wood surfaces",
  },
  {
    type: "image",
    id: "6",
    title: "Deck Restoration",
    service: "Deck & Fence Staining",
    description:
      "Deck cleaned, sanded, and stained. Before and after shows what proper prep and the right product can do.",
    src: "/deck%20before%20and%20after.jpg",
    alt: "Deck before and after professional staining — restored wood finish",
  },
    {
    type: "image",
    id: "10",
    title: "Exterior Gable Painting",
    service: "Exterior Painting",
    description: "Gable after exterior painting — clean finish with precise cut lines.",
    src: "/gable%20repaint.jpg",
    alt: "Exterior gable after painting — clean finish with precise cut lines",
  },
  {
    type: "beforeAfter",
    id: "8",
    title: "Bedroom Repaint",
    service: "Interior Painting",
    description:
      "Bedroom walls, ceiling, trim, and doors refreshed with clean prep and new finish coats throughout.",
    before: {
      src: "/bedbefore.jpg",
      alt: "Bedroom before interior painting — walls and trim in need of repainting",
    },
    after: {
      src: "/bedafter.jpg",
      alt: "Bedroom after interior painting — walls and trim with fresh coat",
    },
  },
  {
    type: "beforeAfter",
    id: "9",
    title: "Staircase Repaint",
    service: "Interior Painting",
    description:
      "Staircase walls and trim cleaned up and repainted — crisp lines and an even finish throughout.",
    before: {
      src: "/stairbefore.jpg",
      alt: "Stairs before interior painting — walls and trim in need of repainting",
    },
    after: {
      src: "/stairafter.jpg",
      alt: "Stairs after interior painting — walls and trim with fresh coat",
    },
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
            {items.map((item) => {
              if (item.type === "beforeAfter") {
                return (
                  <article
                    key={item.id}
                    className="sm:col-span-2 lg:col-span-3 bg-white border border-slate-100 rounded-sm overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-px bg-slate-100">
                      {/* Before */}
                      <div className="relative overflow-hidden bg-slate-100" style={{ aspectRatio: "9/16" }}>
                        <Image
                          src={item.before.src}
                          alt={item.before.alt}
                          fill
                          className="object-contain"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 50vw"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                            Before
                          </span>
                        </div>
                      </div>
                      {/* After */}
                      <div className="relative overflow-hidden bg-slate-100" style={{ aspectRatio: "9/16" }}>
                        <Image
                          src={item.after.src}
                          alt={item.after.alt}
                          fill
                          className="object-contain"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 50vw"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-navy/90 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                            After
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-navy/90 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                          {item.service}
                        </span>
                        <h2 className="font-serif text-lg text-navy leading-snug">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              }

              return (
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
              );
            })}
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
