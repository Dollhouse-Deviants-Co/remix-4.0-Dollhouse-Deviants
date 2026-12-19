/**
 * Google Analytics 4 (gtag.js) helpers.
 *
 * The site is a React Router SPA: index.html loads gtag once, with
 * `send_page_view: false`, so the initial config does NOT count a view.
 * AnalyticsTracker (inside the Router) sends exactly one page_view per
 * route — first route included — which fixes the gap where SPA pages
 * (DEV Locker, Trevor, OSINT, …) showed 0 views in GA.
 */

export const GA_MEASUREMENT_ID = 'G-PH7EKTY21Q';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function gtag(...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

export function trackPageView(path: string): void {
  gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    send_to: GA_MEASUREMENT_ID,
  });
}

/**
 * Fired when a store badge / store button is clicked.
 * Catalog cards opt in with data attributes on the link — no per-card code:
 *   <a href="STORE_URL" data-store-product="deviant-pink-scrollbars"
 *      data-store-name="chrome-web-store">…badge…</a>
 */
export function trackStoreClick(product: string, store: string, url: string): void {
  gtag('event', 'store_click', {
    product,
    store,
    link_url: url,
    send_to: GA_MEASUREMENT_ID,
  });
}
