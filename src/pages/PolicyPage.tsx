import { PolicyContent } from "@/components/marketing/PolicyContent";
import { usePageSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function PolicyPage() {
  usePageSeo({
    title: "Privacy Policy",
    description:
      "SmartSeyali Tech privacy policy — transparency in how we collect, handle, and safeguard customer data, WhatsApp conversations, and Meta API tokens.",
    path: "/policy/",
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "Privacy Policy", path: "/policy/" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <PolicyContent />
    </>
  );
}
