import { ContactContent } from "@/components/marketing/ContactContent";
import { usePageSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function ContactPage() {
  usePageSeo({
    title: "Contact Us",
    description:
      "Get in touch with SmartSeyali Tech. Request an e-commerce platform demo, ask architecture questions, or reach our engineering support team in Tiruppur, Tamil Nadu.",
    path: "/contact/",
    keywords: [
      "contact SmartSeyali",
      "hire e-commerce developers",
      "SmartSeyali phone number",
      "Tiruppur software development office",
    ],
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "Contact", path: "/contact/" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <ContactContent />
    </>
  );
}
