"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isPrivatePath } from "@/lib/private-paths";

/** Google Tag Manager container ID (public, not a secret). */
const GTM_ID = "GTM-PF9359TH";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Loads the Google Tag Manager container once, in the browser only. Rendered from the root layout.
 * It does not load on a private page.
 */
export function GoogleTagManager() {
  const isPrivate = isPrivatePath(usePathname());

  useEffect(() => {
    if (isPrivate) return;
    const src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    // Strict mode runs effects twice in development; never add the script a second time.
    if (document.querySelector(`script[src="${src}"]`)) return;
    // The start event is what fires the container's page view triggers.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }, [isPrivate]);

  return null;
}
