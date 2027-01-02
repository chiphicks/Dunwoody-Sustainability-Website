"use client";

import { Analytics } from "@vercel/analytics/next";

// Counts visits with Vercel Web Analytics. What people type in the search box is left out.
export function VisitorCounter() {
  return <Analytics beforeSend={(event) => ({ ...event, url: event.url.split("?")[0] })} />;
}
