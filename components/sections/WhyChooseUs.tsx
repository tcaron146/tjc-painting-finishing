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
    title: "Quality Workmanship",
    body: "Every project starts with thorough preparation — the work you don't see is what makes the visible results last. We sand, patch, prime, and protect surfaces before a brush ever touches them.",
  },
  {
    icon: CheckCircle,
    title: "Attention to Detail",
    body: "Crisp lines, even coverage, clean edges. We take the time to mask carefully, work methodically, and leave your home looking exactly the way a professional finish should.",
  },
  {
    icon: MessageSquare,
    title: "Reliable Communication",
    body: "You'll know when we're arriving, what we're working on, and when we're done. We keep the job site clean and answer questions promptly throughout the project.",
  },
  {
    icon: ClipboardList,
    title: "Professional Results",
    body: "We use premium paints and exterior coatings designed to hold up against New England's demanding climate — freeze-thaw cycles, humidity, and UV exposure included.",
  },
  {
    icon: User,
    title: "Personalized Service",
    body: "As a locally owned company, we have a direct stake in the quality of every job. You'll work with us — not a rotating crew of subcontractors — from estimate to completion.",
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
              eyebrow="Why TJC Painting & Finishing"
              heading="The Difference a Careful Contractor Makes"
              subheading="A painting project is a significant investment in your home. Here's how we approach the work to protect that investment."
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
