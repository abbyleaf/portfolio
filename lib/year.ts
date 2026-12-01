import { cacheLife } from "next/cache";

/**
 * The current year, for the footer copyright and the "Folio/26" and "EST. 2026" ruler labels.
 * Cached (cacheComponents forbids a bare `new Date()` in a prerender) and refreshed daily, so
 * the labels roll over within a day of New Year. Everything else that shows a year is fixed text.
 */
export async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** The year's last two digits, as in "Folio/26". */
export async function currentYearShort(): Promise<string> {
  return String(await currentYear()).slice(-2);
}
