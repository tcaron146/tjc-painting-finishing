import type { Metadata } from "next";
import { BUSINESS } from "./constants";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  imageUrl?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  imageUrl,
  imageAlt,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = `${BUSINESS.domain}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_US",
      siteName: BUSINESS.name,
      images: imageUrl
        ? [{ url: imageUrl, alt: imageAlt ?? title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function buildServiceMetadata(
  serviceName: string,
  slug: string,
  description: string
): Metadata {
  return buildMetadata({
    title: `${serviceName} | North Shore & Merrimack Valley MA | TJC Painting & Finishing`,
    description,
    path: `/services/${slug}`,
  });
}

export function buildLocationMetadata(
  locationName: string,
  slug: string
): Metadata {
  return buildMetadata({
    title: `Painters in ${locationName}, MA | TJC Painting & Finishing`,
    description: `Professional residential painting, finish work, and home services for homeowners in ${locationName}, MA. TJC Painting & Finishing serves the North Shore and Merrimack Valley.`,
    path: `/service-areas/${slug}`,
  });
}
