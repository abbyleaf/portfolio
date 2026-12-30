/** The phrase shown in the hero. */
export const heroPhrase = "complex product rules";

/**
 * Archived: the three phrases the hero used to type out one after another.
 * To bring the animation back, render <RotatingPhrase phrases={heroPhrases} /> in app/page.tsx
 * in place of the static phrase (components/RotatingPhrase.tsx is kept for this).
 */
export const heroPhrases = [
  "loosely defined problems",
  "everyday workflows",
  "complex product rules",
];

export const designStrengths = [
  "Workflow design",
  "Product thinking",
  "Interaction design",
  "Systems thinking",
  "User research",
  "UI design",
  "Prototyping",
];

export const howIWork = [
  "Problem framing",
  "Workflow mapping",
  "Usability testing",
  "Design iteration",
  "Information hierarchy",
  "Scope decisions",
];

export const currently = [
  { label: "Currently", value: "Open to work" },
  { label: "Previously", value: "Senior Product Designer @ SWAT Mobility" },
  { label: "Off-screen", value: "Paper craft, collecting stamps and stickers" },
];

export type CaseStudySummary = {
  slug: string;
  number: string;
  year: string;
  category: string;
  title: string;
  /** Short name for the case study page header and the "next case study" band. */
  shortTitle: string;
  summary: string;
  tags: string[];
  /**
   * Set by CaseStudyList from the study's `status` frontmatter, never in the data below.
   * True shows the "Coming soon" card with no link.
   */
  comingSoon?: boolean;
  /** Shows a "Confidential" badge on the card's picture. */
  confidential?: boolean;
};

export const caseStudies: CaseStudySummary[] = [
  {
    slug: "campus-ride-booking",
    number: "01",
    year: "2026",
    category: "Passenger transport · mobile app",
    title: "Bringing shuttle and on-demand rides together",
    shortTitle: "Campus ride booking",
    summary:
      "Integrated a fixed-route shuttle service into an existing university ride app. Within four months of launch, over 80% of dormitory students who tried the shuttle used it again.",
    tags: [
      "Product Thinking",
      "Product Evolution",
      "AI Tools",
      "Data-Informed Design",
    ],
  },
  {
    slug: "order-splitting",
    number: "02",
    year: "2026",
    category: "Logistics · web",
    title: "Extending order splitting to suggest product quantities that fit",
    shortTitle: "Order splitting",
    confidential: true,
    summary:
      "Designed for a delivery operation handling 2,000 to 3,000 orders daily, with a planned rollout to 25+ planners.",
    tags: [
      "Workflow Research",
      "Product Framing",
      "AI Tools",
      "Prototyping",
    ],
  },
  {
    slug: "manual-route-planning",
    number: "03",
    year: "2025",
    category: "Logistics · web",
    title: "Giving planners control over automated routes",
    shortTitle: "Manual route planning",
    summary:
      "Designed manual planning and violation review features that gave transport planners control over automated routes. Shipped as part of a logistics platform supporting 30+ planners and a median of 11,000 orders daily.",
    tags: [
      "Product Thinking",
      "User Research",
      "Interaction Design",
      "Prototyping",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  tone: "canvas" | "warm" | "cool";
  tilt: "none" | "left" | "right";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "One of her strengths is always asking ‘why’ before jumping into a solution.",
    name: "Kevin",
    role: "Product manager",
    tone: "canvas",
    tilt: "left",
  },
  {
    quote:
      "Abigail pays close attention to the finer points of an interface, from spacing and alignment to visual consistency.",
    name: "Valerie",
    role: "Design team lead",
    tone: "warm",
    tilt: "none",
  },
  {
    quote:
      "She'll rework it to make implementation easier without losing what made the design good in the first place.",
    name: "Shaina",
    role: "QA engineer",
    tone: "cool",
    tilt: "right",
  },
  {
    quote:
      "Abigail has a strong ability to understand complex problems and translate them into thoughtful, intuitive user experiences.",
    name: "Darren",
    role: "Product manager",
    tone: "canvas",
    tilt: "left",
  },
  {
    quote:
      "She was extremely organised, especially with file management and keeping design work structured and easy to follow.",
    name: "Melvin",
    role: "Product designer",
    tone: "warm",
    tilt: "right",
  },
  {
    quote:
      "Abigail would take the time to understand the market, research competitors, and look at how similar products approached the problem.",
    name: "Oleg",
    role: "Lead mobile developer",
    tone: "cool",
    tilt: "none",
  },
  {
    quote:
      "She cared deeply about the final product, regularly testing the UI and documenting bugs clearly so issues could be resolved early.",
    name: "Fernando",
    role: "Senior QA engineer",
    tone: "canvas",
    tilt: "left",
  },
  {
    quote:
      "Abigail was always my go-to person for constructive critique, and our conversations about flows and edge cases pushed me to think more carefully as a designer...",
    name: "Callie",
    role: "Product designer",
    tone: "warm",
    tilt: "right",
  },
];

export const footerLinks = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abigailyeap/" },
  { label: "Email", href: "mailto:abigailyeap@gmail.com" },
];
