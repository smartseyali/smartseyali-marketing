import { ProductsContent } from "@/components/marketing/ProductsContent";
import { usePageSeo, breadcrumbJsonLd } from "@/lib/seo";
import { MARKETING_MODULES, categoriesOf } from "@/data/marketingData";

export default function ProductsPage() {
  usePageSeo({
    title: "Products & Software Modules",
    description:
      "Explore SmartSeyali's specialized business software: Meta-verified Instagram automation (InstaFlow), WhatsApp Business Cloud API suite, and modern e-commerce commerce platforms.",
    path: "/products/",
    keywords: [
      "SmartSeyali products",
      "InstaFlow Instagram software",
      "WhatsApp business API modules",
      "e-commerce SaaS software India",
    ],
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "Products", path: "/products/" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <ProductsContent
        modules={MARKETING_MODULES}
        categories={categoriesOf(MARKETING_MODULES)}
      />
    </>
  );
}
