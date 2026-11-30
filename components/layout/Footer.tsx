import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS, PRIMARY_SERVICES, SECONDARY_SERVICES, LOCATIONS } from "@/lib/constants";

const SITE_YEAR = 2026; // Update annually

export default function Footer() {
  return (
    <footer className="bg-navy text-white" aria-label="Site footer">
      {/* ── Main footer content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Column 1: Brand ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="flex items-baseline gap-1 mb-4"
              aria-label="TJC Painting &amp; Finishing — Home"
            >
              <span className="font-serif text-2xl font-semibold text-white tracking-tight">
                TJC
              </span>
              <span className="font-sans text-xs font-medium text-powder uppercase tracking-widest">
                Painting &amp; Finishing
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-2 max-w-xs">
              Residential painting, finish work, and home services across the
              North Shore and Merrimack Valley, Massachusetts.
            </p>
            <p className="text-white/40 text-xs mb-5">Licensed &amp; Insured</p>
            <div className="flex items-center gap-3">
              {BUSINESS.social.facebook !== "#" && (
                <a
                  href={BUSINESS.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-powder transition-colors"
                  aria-label="TJC Painting &amp; Finishing on Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              {BUSINESS.social.instagram !== "#" && (
                <a
                  href={BUSINESS.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-powder transition-colors"
                  aria-label="TJC Painting &amp; Finishing on Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* ── Column 2: Services ── */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
              Painting &amp; Finishing
            </h3>
            <ul className="space-y-2.5 mb-6">
              {PRIMARY_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-3">
              Additional Services
            </h3>
            <ul className="space-y-2">
              {SECONDARY_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Company + Areas ── */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-5">
              Company
            </h3>
            <ul className="space-y-2.5 mb-8">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Work", href: "/gallery" },
                { name: "Service Areas", href: "/service-areas" },
                { name: "Request Estimate", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2">
              {LOCATIONS.slice(0, 6).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/service-areas/${loc.slug}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {loc.name}, MA
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/service-areas"
                  className="text-sm text-powder hover:text-white transition-colors"
                >
                  View all areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* ── Column 4: Contact ── */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-powder mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-start gap-3 text-sm text-white/70 hover:text-white transition-colors"
                  aria-label={`Call us at ${BUSINESS.phone}`}
                >
                  <Phone size={15} className="mt-0.5 shrink-0 text-powder" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-start gap-3 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-powder" />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={15} className="mt-0.5 shrink-0 text-powder" />
                <span>
                  Serving the North Shore &amp; Merrimack Valley, MA
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block bg-powder text-navy text-sm font-semibold px-5 py-3 rounded-sm hover:bg-white transition-colors"
              >
                Request a Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            &copy; {SITE_YEAR} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Residential Painting &amp; Finish Work &middot; North Shore &amp; Merrimack Valley, MA
          </p>
        </div>
      </div>
    </footer>
  );
}
