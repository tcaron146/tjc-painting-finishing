import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import EstimateForm from "@/components/forms/EstimateForm";
import { buildMetadata } from "@/lib/metadata";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Request a Free Estimate | TJC Painting & Finishing",
  description:
    "Request a free estimate from TJC Painting & Finishing for interior painting, exterior painting, trim work, deck staining, pressure washing, soft washing, or gutter cleaning across the North Shore and Merrimack Valley, MA.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Free Estimates"
            heading="Request a Free Estimate"
            subheading="Fill out the form below and we'll be in touch within one business day to schedule a visit and discuss your project."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Form + contact details ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-3 lg:gap-14">
            {/* ── Contact sidebar ── */}
            <div className="lg:col-span-1 mb-12 lg:mb-0">
              <h2 className="font-serif text-2xl text-navy mb-8 leading-tight">
                Get in Touch
              </h2>

              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-cream shrink-0 mt-0.5">
                    <Phone size={17} className="text-navy" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Phone</p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-navy font-semibold text-sm hover:text-navy-light transition-colors"
                    >
                      {BUSINESS.phone}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">Call or text</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-cream shrink-0 mt-0.5">
                    <Mail size={17} className="text-navy" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Email</p>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="text-navy font-semibold text-sm hover:text-navy-light transition-colors"
                    >
                      {BUSINESS.email}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">We respond within 24 hours</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-cream shrink-0 mt-0.5">
                    <MapPin size={17} className="text-navy" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Service Territory</p>
                    <p className="text-navy text-sm font-semibold">North Shore &amp; Merrimack Valley</p>
                    <p className="text-xs text-slate-500 mt-0.5">Massachusetts</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-cream shrink-0 mt-0.5">
                    <Clock size={17} className="text-navy" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Response Time</p>
                    <p className="text-navy text-sm font-semibold">Within one business day</p>
                    <p className="text-xs text-slate-500 mt-0.5">Mon–Fri</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 pt-8 border-t border-slate-100">
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong className="text-navy">Licensed &amp; Insured.</strong> TJC Painting &amp; Finishing carries the appropriate licensing and insurance for all residential work in Massachusetts.
                </p>
              </div>
            </div>

            {/* ── Form ── */}
            <div className="lg:col-span-2">
              <EstimateForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
