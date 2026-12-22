import { TermsContent } from "@/components/marketing/TermsContent";
import { usePageSeo, breadcrumbJsonLd } from "@/lib/seo";

export default function TermsPage() {
  usePageSeo({
    title: "Terms & Conditions",
    description:
      "SmartSeyali Tech terms and conditions of service — platform usage guidelines, billing commitments, SLA, and software licenses.",
    path: "/terms/",
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Terms & Conditions", path: "/terms/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <TermsContent />
    </>
  );
}
