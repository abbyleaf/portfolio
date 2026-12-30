type SectionHeaderProps = {
  marker: string;
  title: string;
  /** The italic coloured second line. Used once, in the hero; other headings leave it out. */
  subtitle?: string;
  tone?: "cool" | "warm" | "pink";
  titleId?: string;
  /** The page title on a page with no other h1; every other header stays an h2. */
  as?: "h1" | "h2";
  /** "hero" is the large size used for the Home page heading. */
  size?: "default" | "hero";
};

export function SectionHeader({
  marker,
  title,
  subtitle,
  tone = "cool",
  titleId,
  as: Heading = "h2",
  size = "default",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-item-18">
      <p className="font-mono text-mono-marker uppercase text-text-muted">
        {marker}
      </p>
      <Heading id={titleId} className="flex flex-col">
        <span
          className={`font-sans ${size === "hero" ? "text-heading-inter-hero" : "text-heading-inter-xl"} text-text-primary`}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={`font-heading font-wonk ${size === "hero" ? "text-heading-fraunces-italic-hero" : "text-heading-fraunces-italic-xl"} italic ${
              tone === "warm"
                ? "text-text-accent-warm"
                : tone === "pink"
                  ? "text-red-500" /* red-400 is under 3:1; red-500 is 3.4:1 on canvas */
                  : "text-text-accent-cool"
            }`}
          >
            {subtitle}
          </span>
        )}
      </Heading>
    </div>
  );
}
