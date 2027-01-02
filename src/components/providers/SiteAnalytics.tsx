"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Only the path of a page is counted. Query strings and fragments can carry
 * one-time codes and tokens (sign-in callbacks, for one), so they are dropped
 * before anything leaves the browser.
 */
export function pathOnly(url: string): string {
  return url.replace(/[?#].*$/, "");
}

/** Cookieless visitor and page-view counts (Vercel Web Analytics). */
export function SiteAnalytics() {
  return <Analytics beforeSend={(event) => ({ ...event, url: pathOnly(event.url) })} />;
}
