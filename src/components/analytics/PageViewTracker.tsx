import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "@/lib/gtm";
import { captureAttribution } from "@/lib/attribution";

export function PageViewTracker() {
  const { pathname, search } = useLocation();
  const lastUrl = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
    const url = search ? `${pathname}${search}` : pathname;
    if (url !== lastUrl.current) {
      lastUrl.current = url;
      trackPageView(url);
    }
  }, [pathname, search]);

  return null;
}
