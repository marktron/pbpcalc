export const GA_ID = "G-K76F0TEC2F";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a Google Analytics event. A no-op outside production builds. */
export function track(event: string, params: Record<string, unknown>): void {
  if (process.env.NODE_ENV !== "production") return;
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}
