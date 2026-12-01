import Link from "next/link";
import { caseStudies, footerLinks } from "@/content/home";
import { isCaseStudyVisible } from "@/lib/case-studies";
import { currentYear } from "@/lib/year";
import { WalkingAbi } from "./WalkingAbi";

const labelClass =
  "font-sans text-label-upper uppercase text-grey-44";

/** `comingSoon` drops what would lead to hidden pages: the résumé and the case study list. */
export async function SiteFooter({ comingSoon }: { comingSoon?: boolean } = {}) {
  const visible = await Promise.all(
    caseStudies.map((study) => isCaseStudyVisible(study.slug)),
  );
  const year = await currentYear();
  return (
    <footer id="contact" data-ruler-section="Contact" className="flex flex-col items-center gap-item-m overflow-x-clip bg-surface-primary px-item-64 max-xl:px-item-40 max-md:px-item-24 pb-item-m pt-item-56">
      <div className="grid min-h-item-117_4 w-full max-w-width-1400 grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-item-40 max-md:grid-cols-1">
        <div className="flex flex-col gap-item-9">
          <p data-abi-stop className={labelClass}>Work with me</p>
          <a
            href="mailto:abigailyeap@gmail.com"
            className="font-sans text-heading-inter-lg text-text-primary"
          >
            abigailyeap@gmail.com
          </a>
        </div>
        <nav aria-label="My info" className="flex flex-col gap-item-10">
          <p data-abi-stop className={labelClass}>My info</p>
          <ul className="flex flex-col gap-item-6">
            {footerLinks
              .filter((link) => !(comingSoon && link.href.endsWith(".pdf")))
              .map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...((link.href.endsWith(".pdf") || link.href.startsWith("http")) && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="font-sans text-label-sm text-text-primary hover:underline"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {!comingSoon && (
        <nav
          aria-label="Recommended case studies"
          className="flex flex-col gap-item-10"
        >
          <p data-abi-stop className={labelClass}>Recommended case studies</p>
          <ul className="flex flex-col gap-item-6">
            {caseStudies.map((study, index) => (
              <li key={study.slug} className="font-sans text-label-sm text-text-primary">
                {visible[index] ? (
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="hover:underline"
                  >
                    {footerTitles[study.slug]}
                  </Link>
                ) : (
                  <span className="text-text-muted">
                    {footerTitles[study.slug]} (coming soon)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        )}
      </div>
      {/* Abi walks on the copyright's hairline: the lane sits right on top of it. Her stops
          follow the labels marked data-abi-stop. */}
      <WalkingAbi />
      <div className="-mt-item-m flex w-full max-w-width-1400 justify-between gap-item-8 border-t-(length:--stroke-hairline) border-grey-10/10 pt-item-33 font-sans text-label-caption uppercase text-text-sub-headers max-md:flex-col">
        <p>© Copyright {year} Abigail Yeap · Singapore</p>
        {/* A nudge to click Abi, who walks on this row's top line. */}
        <p>
          <span className="max-md:hidden">Catch me with a click ✳</span>
          <span className="md:hidden">Tap me if you can ✳</span>
        </p>
      </div>
    </footer>
  );
}

const footerTitles: Record<string, string> = {
  "campus-ride-booking": "Campus Ride Booking",
  "order-splitting": "Order Splitting",
  "manual-route-planning": "Manual Route Planning",
};
