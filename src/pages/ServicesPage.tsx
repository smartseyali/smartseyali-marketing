import { FeaturesContent } from "@/components/marketing/FeaturesContent";
import { usePageSeo, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { MARKETING_MODULES } from "@/data/marketingData";

export default function ServicesPage() {
  usePageSeo({
    title: "Engineering Services & Platforms",
    description:
      "Custom e-commerce web engineering, native iOS & Android mobile apps, and official Meta API marketing automations built for high-growth brands.",
    path: "/services/",
    keywords: [
      "ecommerce website development",
      "Shopify custom app development",
      "mobile app development India",
      "iOS Android e-commerce apps",
      "Meta API integration services",
      "Tiruppur software agency",
    ],
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "Services", path: "/services/" }]);
  const serviceSchema = serviceJsonLd({
    name: "E-Commerce, Mobile Apps & Automation Engineering",
    description:
      "Full-stack digital engineering studio building custom e-commerce web storefronts, native iOS & Android apps, and Meta API marketing automations.",
    serviceType: "Software & Web Development",
    url: "https://smartseyali.com/services/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <FeaturesContent modules={MARKETING_MODULES} />
    </>
  );
}
