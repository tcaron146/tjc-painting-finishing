import { Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

/**
 * Testimonials section — placeholders only.
 * Replace with verified customer reviews before publishing.
 */
const testimonials = [
  {
    id: 1,
    quote:
      "Customer testimonial will appear here. Replace with a verified review from a real homeowner before the site goes live.",
    author: "Homeowner Name",
    location: "Town, MA",
    service: "Exterior Painting",
  },
  {
    id: 2,
    quote:
      "Customer testimonial will appear here. Replace with a verified review from a real homeowner before the site goes live.",
    author: "Homeowner Name",
    location: "Town, MA",
    service: "Interior Painting",
  },
  {
    id: 3,
    quote:
      "Customer testimonial will appear here. Replace with a verified review from a real homeowner before the site goes live.",
    author: "Homeowner Name",
    location: "Town, MA",
    service: "Deck Staining",
  },
];

export default function Testimonials() {
  return (
    <section
      className="bg-cream py-20 sm:py-24 lg:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          eyebrow="Customer Reviews"
          heading="What Homeowners Are Saying"
          subheading="We'll let the work speak for itself. These are real homeowner experiences — updated as reviews come in."
          align="center"
          headingAs="h2"
        />

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="bg-white rounded-sm p-8 flex flex-col border border-slate-100 shadow-sm"
            >
              <Quote size={24} className="text-powder mb-5 shrink-0" />
              <blockquote className="flex-1">
                <p className="text-slate-600 text-sm leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption>
                <p className="font-sans font-semibold text-navy text-sm">
                  {t.author}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.location} &middot; {t.service}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Testimonials are placeholders — replace with verified customer
          reviews before publishing.
        </p>
      </div>
    </section>
  );
}
