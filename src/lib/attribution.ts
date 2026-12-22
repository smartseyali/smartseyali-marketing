/**
 * First-touch attribution capture.
 *
 * UTMs live on the landing URL but the form lives on /contact, so the
 * parameters are gone by the time anyone submits. We stash them on the
 * first page of the session and read them back at submit time.
 *
 * First-touch, not last-touch: the ad that introduced someone is the one
 * that earned the lead, so an existing record is never overwritten.
 */

const STORAGE_KEY = "ss_attribution";

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  landing_path?: string;
  referrer?: string;
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

/** Call once per page load on the marketing site. Safe to call repeatedly. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return; // first touch wins

    const params = new URLSearchParams(window.location.search);
    const data: Attribution = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) data[key] = value.slice(0, 255);
    }

    // An internal referrer means this is not the first page of the visit;
    // recording it would attribute the lead to our own site.
    const ref = document.referrer;
    const isExternal = ref && !ref.startsWith(window.location.origin);

    // Nothing to attribute and no external referrer: leave the slot empty so
    // a later ad click in the same session can still claim first touch.
    if (Object.keys(data).length === 0 && !isExternal) return;

    data.landing_path = window.location.pathname.slice(0, 255);
    if (isExternal) data.referrer = ref.slice(0, 500);

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Private-browsing sessionStorage denial is not worth breaking the page for.
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

/**
 * Meta's click and browser cookies. The Conversions API matches far better
 * when these are present, and they can only be read client-side.
 */
export function getMetaCookies(): { fbc?: string; fbp?: string } {
  if (typeof document === "undefined") return {};
  const read = (name: string) =>
    document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${name}=`))
      ?.split("=")[1];
  return { fbc: read("_fbc"), fbp: read("_fbp") };
}

/** Shared between the browser pixel event and the server CAPI event. */
export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
