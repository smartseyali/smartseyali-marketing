import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { GTMScript, GTMNoScript } from "@/components/analytics/GTMScript";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import WhatsAppButton from "@/components/marketing/WhatsAppButton";
import { SmoothScrollProvider } from "@/components/marketing/SmoothScrollProvider";
import { ScrollChapterTracker } from "@/components/marketing/ScrollChapterTracker";
import { MARKETING_MODULES } from "@/data/marketingData";

function ScrollToTopAndHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scroll = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };
      if (!scroll()) {
        const timer = setTimeout(scroll, 120);
        return () => clearTimeout(timer);
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function MarketingLayout() {
  const { pathname } = useLocation();
  const products = MARKETING_MODULES.map((m) => ({
    slug: m.slug,
    name: m.name,
    tagline: m.tagline,
  }));

  return (
    <>
      <GTMScript />
      <GTMNoScript />
      <PageViewTracker />
      <ScrollToTopAndHash />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />
      <SmoothScrollProvider>
        <div className="light-forced min-h-screen flex flex-col bg-white text-gray-900 relative">
          <Navbar products={products} />
          <main className="flex-1 pt-16">
            <Outlet />
          </main>
          <Footer products={products} />
          <WhatsAppButton />
          {pathname === "/" && <ScrollChapterTracker />}
        </div>
      </SmoothScrollProvider>
    </>
  );
}
