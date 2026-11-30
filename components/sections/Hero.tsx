import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, Shield, Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      className="relative min-h-[88vh] flex items-center"
      aria-label="Hero section"
    >
      {/* ── Background photo — real project photography ── */}
      <Image
        src="/full%20house%20repaint.jpg"
        alt="Professionally painted home exterior — clean, even finish with crisp trim work"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
        quality={85}
      />

      {/* ── Gradient overlay — deeper on left for legible text ── */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/25"
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-5">
            Residential Painting &middot; Massachusetts
          </p>

          {/* H1 */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
            Painting homes.<br />Getting the details right.
          </h1>

          {/* Supporting copy */}
          <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            Interior and exterior painting, trim work, deck and fence staining,
            and exterior maintenance for Massachusetts homeowners. Good prep,
            clean work, no shortcuts.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy font-semibold px-8 py-4 rounded-sm hover:bg-cream transition-colors text-base"
            >
              Request an Estimate
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/60 font-semibold px-8 py-4 rounded-sm hover:border-white hover:bg-white/10 transition-colors text-base"
            >
              Explore Our Work
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Shield size={15} className="text-powder shrink-0" />
              Licensed &amp; Insured
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Star size={15} className="text-powder shrink-0" />
              Locally Owned &amp; Operated
            </div>
            {BUSINESS.phone && (
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone size={15} className="text-powder shrink-0" />
                {BUSINESS.phone}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
