export const GTM_ID = import.meta.env.VITE_GTM_ID || "GTM-58XDZQF4";

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function pushDataLayer(event: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

export function trackPageView(url: string) {
  pushDataLayer({ event: "page_view", page_path: url });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  pushDataLayer({ event: name, ...params });
}
