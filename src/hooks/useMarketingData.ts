import {
  MARKETING_MODULES,
  PLATFORM_FAQS,
  PLATFORM_TAX_CONFIG,
  PLATFORM_TESTIMONIALS,
  PRICING_PLANS,
  SITE_INFO,
  SYSTEM_MODULES,
  TENANT_SHOWCASE,
} from "@/data/marketingData";

export function useMarketingTestimonials() {
  return { testimonials: PLATFORM_TESTIMONIALS, loading: false };
}

export function useTenantShowcase() {
  return { tenants: TENANT_SHOWCASE, loading: false };
}

export function useMarketingFaqs(category?: string) {
  const faqs = category
    ? PLATFORM_FAQS.filter((f) => f.category === category)
    : PLATFORM_FAQS;
  return { faqs, loading: false };
}

export function usePricingPlans() {
  return { plans: PRICING_PLANS, loading: false, error: null as string | null };
}

export function useSystemModules() {
  return { modules: SYSTEM_MODULES, loading: false };
}

export function useMarketingModules() {
  return { modules: MARKETING_MODULES, loading: false };
}

export function usePlatformTaxConfig() {
  return { taxConfig: PLATFORM_TAX_CONFIG, loading: false };
}

export function usePlatformSettings(_keys?: string[]) {
  const settings: Record<string, string> = Object.fromEntries(
    Object.entries(SITE_INFO).map(([k, v]) => [k, String(v)]),
  );
  return { settings, loading: false };
}
