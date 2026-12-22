import { useEffect } from "react";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "./seoUtils";

export type SeoInput = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function usePageSeo({
  title,
  description,
  path = "/",
  ogImage = "/og-default.png",
  keywords,
  noIndex = false,
}: SeoInput) {
  useEffect(() => {
    const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
    const fullTitle =
      title === SITE_NAME
        ? `${SITE_NAME} — ${SITE_TAGLINE}`
        : `${title} | ${SITE_NAME}`;
    const absoluteOgImage = ogImage.startsWith("http")
      ? ogImage
      : `${SITE_URL}${ogImage}`;

    document.title = fullTitle;

    const setMeta = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    };

    setMeta('meta[name="description"]', { name: "description", content: description });
    if (keywords?.length) {
      setMeta('meta[name="keywords"]', {
        name: "keywords",
        content: keywords.join(", "),
      });
    }
    setMeta('meta[name="robots"]', {
      name: "robots",
      content: noIndex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    });
    setMeta('meta[property="og:url"]', { property: "og:url", content: url });
    setMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    setMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    setMeta('meta[property="og:image"]', {
      property: "og:image",
      content: absoluteOgImage,
    });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    setMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    setMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: absoluteOgImage,
    });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, path, ogImage, keywords, noIndex]);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: ["SmartSeyali Tech", "SmartSeyali Studio"],
    url: SITE_URL,
    logo: `${SITE_URL}/logos/site.png`,
    image: `${SITE_URL}/og-default.png`,
    description:
      "Engineering high-performance e-commerce websites, native iOS & Android mobile apps, and official Meta-verified Instagram & WhatsApp DM automations for businesses across India.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-90477-36612",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["en", "ta"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "SR Nagar",
      addressLocality: "Tiruppur",
      addressRegion: "Tamil Nadu",
      postalCode: "641603",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.1085,
      longitude: 77.3411,
    },
    sameAs: [
      "https://www.instagram.com/smartseyali",
      "https://github.com/smartseyali",
      "https://wa.me/919047736612",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "High-performance e-commerce websites, native mobile apps, and Meta-verified automation software.",
  };
}

export function softwareApplicationJsonLd(app: {
  name: string;
  description: string;
  applicationCategory?: string;
  operatingSystem?: string;
  url?: string;
  image?: string;
  offers?: { price: string; priceCurrency?: string };
  rating?: { ratingValue: string; reviewCount: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.description,
    applicationCategory: app.applicationCategory || "BusinessApplication",
    operatingSystem: app.operatingSystem || "Android, iOS, Web",
    url: app.url || SITE_URL,
    image: app.image || `${SITE_URL}/logos/site.png`,
    offers: {
      "@type": "Offer",
      price: app.offers?.price || "1499",
      priceCurrency: app.offers?.priceCurrency || "INR",
      priceValidUntil: "2030-12-31",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: app.rating?.ratingValue || "4.9",
      reviewCount: app.rating?.reviewCount || "48",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
      })),
    ],
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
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

export function serviceJsonLd(service: {
  name: string;
  description: string;
  serviceType?: string;
  url?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.serviceType || "Custom Software & Web Development",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    url: service.url || `${SITE_URL}/services/`,
  };
}
