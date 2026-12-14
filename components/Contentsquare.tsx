"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { injectContentsquareScript } from "@contentsquare/tag-sdk";
import { isPrivatePath } from "@/lib/private-paths";

/** Contentsquare project tag (the hashed project ID, not a secret). */
const TAG_ID = "94c3a389a6472";

/**
 * Loads the Contentsquare tag once, in the browser only. Rendered from the root layout. It does not
 * load on a private page; arriving there from a tagged page cannot unload it, but nothing links there.
 */
export function Contentsquare() {
  const pathname = usePathname();
  const isPrivate = isPrivatePath(pathname);

  useEffect(() => {
    if (isPrivate) return;
    // Strict mode runs effects twice in development; never add the script a second time.
    if (document.querySelector(`script[src*="contentsquare.net/uxa/${TAG_ID}"]`)) return;
    injectContentsquareScript({ clientId: TAG_ID });
  }, [isPrivate]);

  return null;
}
