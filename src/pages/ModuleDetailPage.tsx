import { Navigate, useParams } from "react-router-dom";
import { ModuleDetailContent } from "@/components/marketing/ModuleDetailContent";
import { usePageSeo, breadcrumbJsonLd, softwareApplicationJsonLd } from "@/lib/seo";
import { MARKETING_MODULES } from "@/data/marketingData";

export default function ModuleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const mod = MARKETING_MODULES.find((m) => m.slug === slug);

  usePageSeo({
    title: mod ? mod.name : "Products",
    description: mod ? mod.description || mod.tagline : "SmartSeyali products",
    path: mod ? `/products/${mod.slug}/` : "/products/",
    keywords: mod
      ? [
          mod.name,
          `${mod.name} India`,
          `${mod.slug} automation`,
          "SmartSeyali platform",
          "business software",
        ]
      : undefined,
  });

  if (!mod) return <Navigate to="/products" replace />;

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Products", path: "/products/" },
    { name: mod.name, path: `/products/${mod.slug}/` },
  ]);

  const softwareSchema = softwareApplicationJsonLd({
    name: `${mod.name} — SmartSeyali`,
    description: mod.description || mod.tagline,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web",
    url: `https://smartseyali.com/products/${mod.slug}/`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <ModuleDetailContent module={mod} />
    </>
  );
}
