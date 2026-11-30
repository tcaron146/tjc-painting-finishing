"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { BUSINESS, SECONDARY_SERVICES, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobilePrimaryOpen, setMobilePrimaryOpen] = useState(true);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  /* ── Scroll shadow ── */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Close menus on route change ── */
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  /* ── Close "More" dropdown when clicking outside ── */
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href !== "#" && pathname.startsWith(href);

  const isAnyServiceActive = pathname.startsWith("/services");

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">

            {/* ── Logo ── */}
            <Link
              href="/"
              className="flex-shrink-0 group"
              aria-label="TJC Painting & Finishing — Home"
            >
              <span className="font-serif text-xl font-semibold text-navy tracking-tight leading-none">
                TJC
              </span>
              <span className="font-sans text-[10px] font-medium text-slate-500 uppercase tracking-widest leading-none hidden sm:inline ml-1">
                Painting &amp; Finishing
              </span>
            </Link>

            {/* ── Desktop nav ── */}
            <nav
              className="hidden xl:flex items-center gap-0.5"
              aria-label="Primary navigation"
            >
              {/* Primary service links */}
              {[
                { name: "Interior Painting", href: "/services/interior-painting" },
                { name: "Exterior Painting", href: "/services/exterior-painting" },
                { name: "Trim & Finish", href: "/services/trim-finish-work" },
                { name: "Deck Staining", href: "/services/deck-staining" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                    isActive(link.href)
                      ? "text-navy bg-cream"
                      : "text-slate-600 hover:text-navy hover:bg-cream"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* ── More Services dropdown ── */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setMoreOpen((v) => !v)}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    isAnyServiceActive &&
                    !pathname.match(
                      /\/services\/(interior-painting|exterior-painting|trim-finish-work|deck-staining)/
                    )
                      ? "text-navy bg-cream"
                      : "text-slate-600 hover:text-navy hover:bg-cream"
                  }`}
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                >
                  More Services
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      moreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {moreOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-slate-100 shadow-xl rounded-sm py-1 z-50">
                    {SECONDARY_SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        href={service.href}
                        className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-cream hover:text-navy transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Divider */}
              <span className="w-px h-5 bg-slate-200 mx-1" aria-hidden="true" />

              {[
                { name: "Our Work", href: "/gallery" },
                { name: "About", href: "/about" },
                { name: "Service Areas", href: "/service-areas" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                    isActive(link.href)
                      ? "text-navy bg-cream"
                      : "text-slate-600 hover:text-navy hover:bg-cream"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* ── Desktop right: phone + CTA ── */}
            <div className="hidden xl:flex items-center gap-4 flex-shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-1.5 text-sm font-medium text-navy hover:text-navy-light transition-colors"
                aria-label={`Call us at ${BUSINESS.phone}`}
              >
                <Phone size={14} />
                {BUSINESS.phone}
              </a>
              <Link
                href="/contact"
                className="bg-navy text-white text-sm font-semibold px-4 py-2.5 rounded-sm hover:bg-navy-light transition-colors whitespace-nowrap"
              >
                Request Estimate
              </Link>
            </div>

            {/* ── Mobile: phone + hamburger ── */}
            <div className="flex xl:hidden items-center gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="text-navy p-2 hover:bg-cream rounded-sm transition-colors"
                aria-label={`Call ${BUSINESS.phone}`}
              >
                <Phone size={19} />
              </a>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="text-navy p-2 hover:bg-cream rounded-sm transition-colors cursor-pointer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile nav overlay ── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-white pt-16 overflow-y-auto xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="max-w-screen-xl mx-auto px-5 pb-10 pt-4">
            {/* Primary Services */}
            <div className="mb-2">
              <button
                onClick={() => setMobilePrimaryOpen((v) => !v)}
                className="flex items-center justify-between w-full py-3 border-b border-slate-100 text-xs font-semibold uppercase tracking-widest text-slate-400 cursor-pointer"
              >
                Painting &amp; Finishing Services
                <ChevronDown
                  size={14}
                  className={`transition-transform ${mobilePrimaryOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobilePrimaryOpen && (
                <div className="pt-1">
                  {[
                    { name: "Interior Painting", href: "/services/interior-painting" },
                    { name: "Exterior Painting", href: "/services/exterior-painting" },
                    { name: "Trim & Finish Work", href: "/services/trim-finish-work" },
                    { name: "Deck Staining & Refinishing", href: "/services/deck-staining" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between py-3.5 px-1 border-b border-slate-50 text-base font-semibold text-navy hover:text-navy-light transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* More Services */}
            <div className="mb-2">
              <button
                onClick={() => setMobileMoreOpen((v) => !v)}
                className="flex items-center justify-between w-full py-3 border-b border-slate-100 text-xs font-semibold uppercase tracking-widest text-slate-400 cursor-pointer"
              >
                Additional Services
                <ChevronDown
                  size={14}
                  className={`transition-transform ${mobileMoreOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileMoreOpen && (
                <div className="pt-1">
                  {SECONDARY_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      href={service.href}
                      className="flex items-center justify-between py-3 px-1 border-b border-slate-50 text-sm font-medium text-slate-600 hover:text-navy transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other nav links */}
            {[
              { name: "Our Work", href: "/gallery" },
              { name: "Service Areas", href: "/service-areas" },
              { name: "About", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center py-4 border-b border-slate-100 text-base font-semibold text-navy hover:text-navy-light transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile CTAs */}
            <div className="mt-8 space-y-3">
              <Link
                href="/contact"
                className="block w-full bg-navy text-white text-center font-semibold py-4 rounded-sm hover:bg-navy-light transition-colors"
              >
                Request a Free Estimate
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 w-full border-2 border-navy text-navy font-semibold py-4 rounded-sm hover:bg-cream transition-colors"
              >
                <Phone size={16} />
                {BUSINESS.phone}
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* ── Spacer so content doesn't hide behind fixed header ── */}
      <div className="h-16 sm:h-18" aria-hidden="true" />
    </>
  );
}
