import { BUSINESS } from "./constants";

/** LocalBusiness JSON-LD schema */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BUSINESS.domain}/#business`,
    name: BUSINESS.name,
    url: BUSINESS.domain,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      addressCountry: BUSINESS.address.addressCountry,
    },
    areaServed: [
      "North Shore, Massachusetts",
      "Merrimack Valley, Massachusetts",
    ],
    description:
      "Professional residential painting, finish work, and exterior home services for homeowners across the North Shore and Merrimack Valley of Massachusetts.",
    serviceType: [
      "Interior Painting",
      "Exterior Painting",
      "Trim & Finish Work",
      "Deck & Fence Staining",
      "Soft Washing",
      "Pressure Washing",
      "Gutter Cleaning",
      "Window Cleaning",
    ],
    sameAs: [BUSINESS.social.facebook, BUSINESS.social.instagram].filter(
      (u) => u !== "#"
    ),
  };
}

/** Service JSON-LD schema */
export function serviceSchema(
  name: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BUSINESS.domain}${url}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BUSINESS.domain}/#business`,
      name: BUSINESS.name,
    },
    areaServed: "North Shore and Merrimack Valley, Massachusetts",
  };
}

/** Breadcrumb JSON-LD schema */
export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BUSINESS.domain}${item.url}`,
    })),
  };
}

/** FAQ JSON-LD schema */
export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
