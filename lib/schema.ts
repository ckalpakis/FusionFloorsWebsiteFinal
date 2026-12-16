// JSON-LD builders. Kept as plain functions returning objects — render them
// with <JsonLd data={...} /> (components/JsonLd.tsx). Centralizing this
// means every page gets consistent, valid schema instead of hand-rolled
// script tags copy-pasted per page.

import { siteConfig, ServiceEntry, LocationEntry, BlogPost } from "@/config/site.config";
import { InlineMarkup } from "@/lib/inline-markup";

import { canonicalUrl } from "@/lib/urls";

const { business, siteUrl } = siteConfig;

// Sitewide LocalBusiness — render once, in the root layout.
// Swap "LocalBusiness" for a more specific type where one exists
// (GeneralContractor, RoofingContractor, Electrician, Plumber, etc.)
// — a more specific @type is stronger signal than the generic one.
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": business.schemaType,
    "@id": `${siteUrl}/#business`,
    name: business.name,
    legalName: business.legalName,
    url: `${siteUrl}/`,
    telephone: business.phoneHref.replace("tel:", ""),
    email: business.email,
    image: `${siteUrl}${business.logoSrc}`,
    logo: `${siteUrl}${business.logoSrc}`,
    description: business.tagline,
    foundingDate: business.foundedYear,
    areaServed: siteConfig.locations.map((l) => ({
      "@type": "City",
      name: `${l.name}, ${l.state}`,
    })),
    sameAs: business.sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phoneHref.replace("tel:", ""),
      email: business.email,
      contactType: "customer service",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Floor coating services",
      itemListElement: siteConfig.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          url: `${siteUrl}/services/${s.slug}`,
        },
      })),
    },
  };
}

export function serviceSchema(service: ServiceEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services/${service.slug}#service`,
    serviceType: service.title,
    category: "Concrete floor coating",
    name: service.title,
    description: service.metaDescription,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: siteConfig.locations.map((l) => ({
      "@type": "City",
      name: `${l.name}, ${l.state}`,
    })),
  };
}

export function locationServiceSchema(location: LocationEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Epoxy floor coatings",
    name: `${business.name} — ${location.name}, ${location.state}`,
    description: location.metaDescription,
    url: `${siteUrl}/locations/${location.slug}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: {
      "@type": "City",
      name: `${location.name}, ${location.state}`,
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: InlineMarkup.plain(item.q),
      acceptedAnswer: { "@type": "Answer", text: InlineMarkup.plain(item.a) },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => {
      const name = item.name.trim();
      if (!name) throw new Error("BreadcrumbList item is missing a name");
      return {
        "@type": "ListItem",
        position: i + 1,
        name,
        item: canonicalUrl(new URL(item.url).pathname),
      };
    }),
  };
}

export function articleSchema(post: BlogPost) {
  const url = canonicalUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Organization",
      name: business.name,
      url: `${siteUrl}/`,
    },
    publisher: { "@id": `${siteUrl}/#business` },
    mainEntityOfPage: url,
    url,
    ...(post.image ? { image: `${siteUrl}${post.image.src}` } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: business.name,
    publisher: { "@id": `${siteUrl}/#business` },
  };
}
