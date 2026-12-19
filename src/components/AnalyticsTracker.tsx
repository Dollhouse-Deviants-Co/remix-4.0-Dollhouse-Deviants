import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView, trackStoreClick } from "../lib/analytics";

/**
 * Sends one GA4 page_view per React Router route change (deduped, so
 * StrictMode double-effects and re-renders never double-count), and
 * fires `store_click` for any clicked link carrying
 * data-store-product / data-store-name (the catalog store badges).
 * Renders nothing.
 */
export default function AnalyticsTracker() {
  const { pathname, search } = useLocation();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const path = pathname + search;
    if (lastPath.current === path) return;
    lastPath.current = path;
    trackPageView(path);
  }, [pathname, search]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.(
        "a[data-store-product][data-store-name]"
      ) as HTMLAnchorElement | null;
      if (!link) return;
      trackStoreClick(
        link.dataset.storeProduct || "",
        link.dataset.storeName || "",
        link.href
      );
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
