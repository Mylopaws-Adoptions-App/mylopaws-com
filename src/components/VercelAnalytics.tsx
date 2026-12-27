'use client';
import { Analytics } from '@vercel/analytics/next';

/** Vercel Web Analytics (cookieless). Order links carry an order id, so the query string is dropped there. */
export function VercelAnalytics() {
  return (
    <Analytics
      beforeSend={(e) => {
        try {
          const u = new URL(e.url);
          if (u.pathname.startsWith('/shopping/order')) return { ...e, url: u.origin + u.pathname };
        } catch { /* keep the event as is */ }
        return e;
      }}
    />
  );
}
