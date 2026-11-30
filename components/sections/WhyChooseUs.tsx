import {
  CheckCircle,
  MessageSquare,
  Paintbrush,
  ClipboardList,
  User,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const reasons = [
  {
    icon: Paintbrush,
    title: "Prep work first, always",
    body: "The stuff you don't see — sanding, patching, priming, protecting surfaces — is what makes the finish hold up. We don't skip it.",
  },
  {
    icon: CheckCircle,
    title: "We cut clean lines",
    body: "Masking tape and patience. Edges are where paint jobs look good or fall apart, and we take our time getting them right.",
  },
  {
    icon: MessageSquare,
    title: "No guessing on your end",
    body: "You'll know when we're showing up, what we're doing that day, and when we're wrapping up. We keep the site clean and get back to you when you have questions.",
  },
  {
    icon: ClipboardList,
    title: "Products built for New England",
    body: "We use exterior coatings that are rated for freeze-thaw cycles and humidity — not whatever's cheapest. It makes a real difference in how long the work holds up.",
  },
  {
    icon: User,
    title: "You deal with us directly",
    body: "No subcontractors, no crews you've never met. From the estimate to the final walkthrough, it's the same people.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-cream py-20 sm:py-24 lg:py-28"
      aria-labelledby="why-tjc-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left: header + intro */}
          <div>
            <SectionHeader
              eyebrow="How We Work"
              heading="What you can expect from us"
              subheading="No surprises, no upselling. Just straight work done the right way."
              align="left"
              headingAs="h2"
            />
          </div>

          {/* Right: reasons list */}
          <div className="mt-12 lg:mt-0 space-y-8">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.title} className="flex gap-5">
                  <div className="shrink-0 mt-0.5">
                    <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-powder/30">
                      <Icon size={19} className="text-navy" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-navy mb-1.5">
                      {reason.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {reason.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
