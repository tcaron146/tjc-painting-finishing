interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  light?: boolean;
  headingAs?: "h1" | "h2" | "h3";
}

export default function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "center",
  light = false,
  headingAs: Heading = "h2",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const textColor = light ? "text-white" : "text-navy";
  const eyebrowColor = light ? "text-powder" : "text-powder-dark";
  const subColor = light ? "text-white/75" : "text-slate-600";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <p
          className={`font-sans text-xs font-semibold uppercase tracking-widest mb-3 ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight ${textColor}`}
      >
        {heading}
      </Heading>
      {subheading && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${subColor}`}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
