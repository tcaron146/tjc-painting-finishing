import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface CTABannerProps {
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export default function CTABanner({
  heading = "Have a project in mind?",
  subheading = "Get in touch for a free estimate. Every estimate starts with an on-site visit and a straight answer.",
  primaryLabel = "Request a Free Estimate",
  primaryHref = "/contact",
}: CTABannerProps) {
  return (
    <section
      className="bg-navy py-20 sm:py-24"
      aria-label="Request an estimate"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-5">
          {heading}
        </h2>

        {/* Subheading */}
        <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          {subheading}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 bg-white text-navy font-semibold px-8 py-4 rounded-sm hover:bg-cream transition-colors text-base"
          >
            {primaryLabel}
            <ArrowRight size={16} />
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/40 font-semibold px-8 py-4 rounded-sm hover:border-white hover:bg-white/10 transition-colors text-base"
            aria-label={`Call us at ${BUSINESS.phone}`}
          >
            <Phone size={16} />
            {BUSINESS.phone}
          </a>
        </div>

        {/* Fine print */}
        <p className="mt-8 text-xs text-white/40">
          Serving Massachusetts &middot; Licensed &amp; Insured
        </p>
      </div>
    </section>
  );
}
