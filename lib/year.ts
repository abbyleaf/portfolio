import { cacheLife } from "next/cache";

/**
 * The current year, for the footer copyright, the "Folio/26" and "EST. 2026" ruler labels, the
 * coming-soon "№ 00 · 2026" sticker and the job tracker's "Job hunt / 2026".
 * The year is Singapore's (Vercel's servers run on UTC, 8 hours behind). Cached, because
 * cacheComponents forbids a bare `new Date()` in a prerender, and refreshed hourly, so the labels
 * roll over within about an hour of midnight on 1 January. Every other year is fixed text.
 */
export async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("hours");
  const year = new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    year: "numeric",
  }).format(new Date());
  return Number(year);
}

/** The year's last two digits, as in "Folio/26". */
export async function currentYearShort(): Promise<string> {
  return String(await currentYear()).slice(-2);
}
