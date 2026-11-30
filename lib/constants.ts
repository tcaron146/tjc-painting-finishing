// ─────────────────────────────────────────────────────────────
//  Business Constants — replace placeholders before launch
// ─────────────────────────────────────────────────────────────

export const BUSINESS = {
  name: "TJC Painting & Finishing",
  legalName: "TJC Painting & Finishing",
  tagline: "Residential Painting & Finish Work",
  phone: "(555) 000-0000",           // ← Replace with real phone
  phoneHref: "tel:+15550000000",    // ← Replace with real number
  email: "info@tjcpaintingfinishing.com", // ← Replace with real email
  address: {
    streetAddress: "",              // ← Replace if applicable
    addressLocality: "North Shore",
    addressRegion: "MA",
    postalCode: "",
    addressCountry: "US",
  },
  // ← Replace SITE_DOMAIN with the final production domain before deploying
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tjcpaintingfinishing.com",
  serviceTerritory: "North Shore and Merrimack Valley, Massachusetts",
  social: {
    facebook: "#",    // ← Replace with real Facebook URL
    instagram: "#",   // ← Replace with real Instagram URL
  },
} as const;

// ─────────────────────────────────────────────────────────────
//  Primary Services — featured prominently throughout the site
// ─────────────────────────────────────────────────────────────

export const PRIMARY_SERVICES = [
  {
    id: "interior-painting",
    name: "Interior Painting",
    slug: "interior-painting",
    shortDescription:
      "Transform your living spaces with clean lines, careful prep, and long-lasting finishes that hold up to daily life.",
    href: "/services/interior-painting",
    icon: "paintbrush-2",
    heroImage: "/bedroom%20repaint.jpg",
    heroImageAlt:
      "Freshly painted bedroom interior with clean white trim and smooth wall finish",
  },
  {
    id: "exterior-painting",
    name: "Exterior Painting",
    slug: "exterior-painting",
    shortDescription:
      "Protect and beautify your home's exterior with professional-grade paints designed to withstand New England weather.",
    href: "/services/exterior-painting",
    icon: "home",
    heroImage: "/full%20house%20repaint.jpg",
    heroImageAlt:
      "Professionally painted home exterior with clean, even finish and crisp trim work",
  },
  {
    id: "trim-finish-work",
    name: "Trim & Finish Work",
    slug: "trim-finish-work",
    shortDescription:
      "Detailed trim painting, finish coats, and woodwork that makes the difference between a good result and an exceptional one.",
    href: "/services/trim-finish-work",
    icon: "scissors",
    heroImage: "/exterior%20gable%20repaint.jpg",
    heroImageAlt:
      "Detailed trim and finish paint work on a home gable and exterior woodwork",
  },
  {
    id: "deck-staining",
    name: "Deck Staining & Refinishing",
    slug: "deck-staining",
    shortDescription:
      "Restore and protect your deck or fence with penetrating stains and quality finishes built for outdoor exposure.",
    href: "/services/deck-staining",
    icon: "layers",
    heroImage: "/exterior%20stain.jpg",
    heroImageAlt:
      "Wood deck and exterior siding surfaces after professional stain application",
  },
] as const;

// ─────────────────────────────────────────────────────────────
//  Secondary Services — supporting offerings
// ─────────────────────────────────────────────────────────────

export const SECONDARY_SERVICES = [
  {
    id: "soft-washing",
    name: "Soft Washing",
    slug: "soft-washing",
    shortDescription:
      "Safe, low-pressure cleaning for roofs, vinyl siding, and surfaces that high pressure can damage.",
    href: "/services/soft-washing",
    icon: "cloud",
    heroImage: null,
    heroImageAlt: null,
  },
  {
    id: "pressure-washing",
    name: "Pressure Washing",
    slug: "pressure-washing",
    shortDescription:
      "Remove years of built-up dirt, algae, and grime from driveways, walkways, patios, and siding.",
    href: "/services/pressure-washing",
    icon: "droplets",
    heroImage: null,
    heroImageAlt: null,
  },
  {
    id: "gutter-cleaning",
    name: "Gutter Cleaning",
    slug: "gutter-cleaning",
    shortDescription:
      "Keep your gutters flowing freely and protect your home from water damage every season.",
    href: "/services/gutter-cleaning",
    icon: "cloud-rain",
    heroImage: null,
    heroImageAlt: null,
  },
  {
    id: "exterior-house-cleaning",
    name: "Exterior House Cleaning",
    slug: "exterior-house-cleaning",
    shortDescription:
      "Professional exterior cleaning to prepare your home for painting or restore its curb appeal.",
    href: "/services/exterior-house-cleaning",
    icon: "sparkles",
    heroImage: null,
    heroImageAlt: null,
  },
] as const;

// Combined — backward-compatible export used throughout the site
export const SERVICES = [
  ...PRIMARY_SERVICES,
  ...SECONDARY_SERVICES,
] as const;

export type PrimaryService = (typeof PRIMARY_SERVICES)[number];
export type SecondaryService = (typeof SECONDARY_SERVICES)[number];
export type Service = (typeof SERVICES)[number];

// ─────────────────────────────────────────────────────────────
//  Service Areas
// ─────────────────────────────────────────────────────────────

export const LOCATIONS = [
  {
    name: "Topsfield",
    slug: "topsfield",
    description:
      "A quiet, wooded town with historic homes and large colonial-style properties.",
  },
  {
    name: "Boxford",
    slug: "boxford",
    description:
      "A rural community known for its conservation land and well-maintained residential properties.",
  },
  {
    name: "Georgetown",
    slug: "georgetown",
    description:
      "A small town with a mix of historic and newer residential construction.",
  },
  {
    name: "North Andover",
    slug: "north-andover",
    description:
      "A growing community with a wide range of residential properties from colonials to newer builds.",
  },
  {
    name: "Andover",
    slug: "andover",
    description:
      "An established community with many classic New England homes and larger estates.",
  },
  {
    name: "Newburyport",
    slug: "newburyport",
    description:
      "A coastal city known for its beautifully preserved Federal-style architecture and historic homes.",
  },
  {
    name: "Ipswich",
    slug: "ipswich",
    description:
      "One of Massachusetts's oldest towns with significant historic architecture and coastal properties.",
  },
  {
    name: "Hamilton",
    slug: "hamilton",
    description:
      "An equestrian community with large residential properties and estate homes.",
  },
  {
    name: "Wenham",
    slug: "wenham",
    description:
      "A small, well-maintained town with older homes and extensive conservation areas.",
  },
  {
    name: "Rowley",
    slug: "rowley",
    description:
      "A coastal community with a mix of antique homes and newer residential construction.",
  },
  {
    name: "Essex",
    slug: "essex",
    description:
      "A small coastal town known for its historic properties and waterfront character.",
  },
  {
    name: "Beverly",
    slug: "beverly",
    description:
      "A coastal city with a diverse range of residential properties from Victorian homes to newer neighborhoods.",
  },
  {
    name: "Danvers",
    slug: "danvers",
    description:
      "A substantial town with a wide variety of residential properties and established neighborhoods.",
  },
  {
    name: "Newbury",
    slug: "newbury",
    description:
      "A coastal community with scenic landscapes, antique homes, and properties along Plum Island.",
  },
  {
    name: "West Newbury",
    slug: "west-newbury",
    description:
      "A quiet, rural town with historic properties and well-established residential neighborhoods.",
  },
  {
    name: "Haverhill",
    slug: "haverhill",
    description:
      "A city on the Merrimack River with a broad range of residential properties and active neighborhoods.",
  },
] as const;

export type Location = (typeof LOCATIONS)[number];

// ─────────────────────────────────────────────────────────────
//  Navigation — primary services get direct top-level links
// ─────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { name: "Interior Painting", href: "/services/interior-painting" },
  { name: "Exterior Painting", href: "/services/exterior-painting" },
  { name: "Trim & Finish", href: "/services/trim-finish-work" },
  { name: "Deck Staining", href: "/services/deck-staining" },
  {
    name: "More Services",
    href: "#",
    children: SECONDARY_SERVICES.map((s) => ({ name: s.name, href: s.href })),
  },
  { name: "Our Work", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Service Areas", href: "/service-areas" },
] as const;
