import { AboutContent } from "@/components/marketing/AboutContent";
import { usePageSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function AboutPage() {
  usePageSeo({
    title: "About Us",
    description:
      "SmartSeyali Tech engineers business software, e-commerce storefronts, and Meta automations that eliminate operational friction. Based in Tiruppur, serving 50+ businesses across India.",
    path: "/about/",
    keywords: [
      "about SmartSeyali",
      "software company Tiruppur",
      "tech agency Tamil Nadu",
      "SmartSeyali team",
    ],
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "About Us", path: "/about/" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <AboutContent />
    </>
  );
}
