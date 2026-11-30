import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import EstimateForm from "@/components/forms/EstimateForm";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Request a Free Estimate | TJC Painting & Finishing",
  description:
    "Request a free estimate from TJC Painting & Finishing for interior painting, exterior painting, trim work, deck staining, pressure washing, soft washing, or gutter cleaning across Massachusetts.",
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
            subheading="Fill out the form and we'll be in touch within one business day to schedule a visit."
            align="center"
            light
            headingAs="h1"
          />
        </div>
      </section>

      {/* ── Form ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EstimateForm />
        </div>
      </section>
    </>
  );
}
