import type { Metadata } from "next";
import { faqItems } from "@/data/faq";
import { aeoSnippets, localArea, timisoaraKeywords } from "@/data/seo-content";
import { services } from "@/data/services";
import { site } from "@/lib/site";

type PageSeoOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function pageUrl(path = ""): string {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function createPageMetadata({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
}: PageSeoOptions): Metadata {
  const url = pageUrl(path);
  const mergedKeywords = [...new Set([...timisoaraKeywords.slice(0, 8), ...keywords])];

  return {
    title,
    description,
    keywords: mergedKeywords,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    metadataBase: new URL(site.url),
    alternates: { canonical: url },
    category: "Montaj aer condiționat Timișoara",
    openGraph: {
      type: "website",
      locale: "ro_RO",
      url,
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: "/images/og-zan-instal.jpg",
          width: 1200,
          height: 630,
          alt: "Montaj aer condiționat Timișoara — unități pe clădire publică",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-zan-instal.jpg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    other: {
      "geo.region": localArea.regionCode,
      "geo.placename": localArea.fullLabel,
      "geo.position": `${site.map.lat};${site.map.lng}`,
      ICBM: `${site.map.lat}, ${site.map.lng}`,
      "content-language": "ro",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: aeoSnippets.whatWeDo,
    inLanguage: "ro-RO",
    publisher: { "@id": `${site.url}/#business` },
  };
}

export function localBusinessJsonLd() {
  const areas = [
    { "@type": "City", name: localArea.locality, containedInPlace: { "@type": "AdministrativeArea", name: localArea.county } },
    ...localArea.metropolitan.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "AdministrativeArea", name: localArea.county },
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: ["ZAN Instal Timișoara", "Montaj climatizare Timiș"],
    description: aeoSnippets.whatWeDo,
    url: site.url,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    image: [`${site.url}/images/lucrari/lucrare-06.jpg`],
    priceRange: "$$",
    currenciesAccepted: "RON",
    paymentAccepted: "Cash, Transfer bancar",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.postalAddress.street,
      addressLocality: site.postalAddress.locality,
      addressRegion: site.postalAddress.county,
      postalCode: site.postalAddress.postalCode,
      addressCountry: site.postalAddress.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.map.lat,
      longitude: site.map.lng,
    },
    areaServed: areas,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        areaServed: localArea.regionCode,
        availableLanguage: ["Romanian"],
      },
    ],
    knowsAbout: [
      "Montaj aer condiționat",
      "Climatizare",
      "Sisteme split",
      "Service HVAC",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicii climatizare Timișoara",
      itemListElement: services.map((s, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          areaServed: localArea.fullLabel,
          provider: { "@id": `${site.url}/#business` },
        },
      })),
    },
  };
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}
