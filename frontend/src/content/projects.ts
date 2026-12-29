/**
 * Project content. Facts here come from docs/BRIEF.md and the resume (Dec 2026) only —
 * no invented metrics, clients or outcomes.
 */

/** Main backend framework of the project (the Work page filters). */
export type ProjectCategory = "laravel" | "node";

/**
 * A screenshot in /public/images/work/<slug>/. Only use screenshots of public pages,
 * with the client's / employer's approval. Desktop: 2880 × 1800 (1440 × 900 at 2×).
 * Mobile: 780 × 1688 (390 × 844 at 2×).
 */
export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** The image is already a finished design (own frame and background): show it edge to edge, without the site's frame. */
  styled?: boolean;
};

/**
 * A simplified sequence diagram for backend work that has no UI to show.
 * Lanes are the systems involved; each step is an arrow from one lane to another
 * (from === to draws a step inside one lane, e.g. "Verify signature").
 */
export type Flow = {
  title: string;
  lanes: { label: string; sub?: string; mine?: boolean }[];
  steps: { from: number; to: number; label: string }[];
  /** Short labels for the compact version shown on project tiles. */
  highlights: string[];
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Short line shown in the work list. */
  service: string;
  category: ProjectCategory[];
  type: string;
  /** Shown in the work list. null = not confirmed yet. */
  location: string | null;
  year: string;
  url?: string;
  status?: string;
  /** Background colour of the project's tiles (behind the screenshot, if there is one). */
  tone: string;
  /** Main desktop screenshot: tiles, hover preview and the case-study main image. */
  cover?: Screenshot;
  /** Extra screenshots shown at the end of the case study. */
  gallery?: (Screenshot & { device: "desktop" | "mobile" })[];
  /** Diagram for backend-only work (shown instead of a screenshot). */
  flow?: Flow;
  summary: string;
  role: string;
  stack: string[];
  contributions: string[];
  challenges?: { problem: string; approach: string }[];
  learnings?: string[];
  hasCaseStudy: boolean;
};

export const projects: Project[] = [
  {
    slug: "vetora-solutions",
    cover: { src: "/images/work/vetora-solutions/vetora-showcase.webp", alt: "Vetora Solutions home page in a browser window", width: 2880, height: 1800, styled: true },
    title: "Vetora Solutions",
    service: "Backend & Integrations",
    category: ["laravel"],
    type: "Technology services website · Australia",
    location: "Australia",
    year: "2026",
    url: "https://vetora.au/",
    tone: "#2f3a4a",
    summary:
      "Business website for an Australian technology services company, where I maintained the Laravel lead-capture backend, its integrations and the deployments.",
    role: "Backend development, integrations, deployment",
    stack: ["PHP", "Laravel", "MySQL", "WordPress REST API", "reCAPTCHA", "SMTP", "Git"],
    contributions: [
      "Maintained the Laravel lead-capture workflows, with server-side validation.",
      "Added reCAPTCHA verification and SMTP email notifications for new leads.",
      "Integrated the WordPress REST API, with caching and fallback handling.",
      "Managed Git-based deployment over SSH and the hosting configuration.",
      "Made server-side security improvements.",
    ],
    challenges: [
      {
        problem: "Blog content lives in WordPress, but the website runs on Laravel.",
        approach:
          "Pulled the content through the WordPress REST API, cached the responses and added fallback handling for when WordPress doesn't respond.",
      },
      {
        problem: "Lead forms attract spam.",
        approach: "Validated every submission on the server and verified reCAPTCHA before sending the SMTP notification.",
      },
    ],
    learnings: ["An external API is a dependency that can fail: cache what you can and plan the fallback."],
    hasCaseStudy: true,
  },
  {
    slug: "matrimony-project",
    title: "Matrimony Project",
    service: "Payment integration",
    category: ["node"],
    type: "Mobile app backend · Client project",
    location: "India",
    year: "2026",
    // url: TODO(Dhanush): Play Store / App Store link, if public
    // Beige, to match the showcase image's background.
    tone: "#ebdcd0",
    // Main image only; the payment diagram (flow) still shows further down the case study.
    cover: { src: "/images/work/matrimony-project/matrimony-showcase.webp", alt: "Concept illustration of a matrimony app on a phone and a tablet", width: 1586, height: 992, styled: true },
    summary:
      "Backend work on a client's matrimony mobile app, built with Node.js, Express and PostgreSQL. I contributed to parts of the Razorpay payment integration, REST API troubleshooting and deployment.",
    role: "Backend development, payment integration, troubleshooting",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Razorpay", "AWS"],
    contributions: [
      "Contributed to backend development with Node.js, Express.js and PostgreSQL, supporting REST API integrations and business logic.",
      "Worked on parts of the Razorpay payment gateway integration for premium plans.",
      "Diagnosed REST API issues to keep transaction processing reliable.",
      "Assisted with AWS deployment workflows, backend troubleshooting and production issue resolution.",
    ],
    flow: {
      title: "How a premium payment works",
      lanes: [
        { label: "Mobile app" },
        { label: "Backend API", sub: "Node.js · Express", mine: true },
        { label: "Razorpay" },
        { label: "PostgreSQL" },
      ],
      steps: [
        { from: 0, to: 1, label: "User chooses a premium plan" },
        { from: 1, to: 2, label: "Create payment order" },
        { from: 0, to: 2, label: "User pays in Razorpay checkout" },
        { from: 2, to: 1, label: "Payment confirmed" },
        { from: 1, to: 3, label: "Save transaction" },
        { from: 1, to: 3, label: "Activate premium plan" },
      ],
      highlights: ["Premium plan", "Razorpay order", "Payment", "Premium active"],
      note: "Simplified view of the app's payment flow. I worked on parts of the backend integration and API troubleshooting, not the whole flow. No client name, data or code is shown.",
    },
    hasCaseStudy: true,
  },
  {
    slug: "trionova-innovations",
    cover: { src: "/images/work/trionova-innovations/trionova-showcase.webp", alt: "Trionova Innovations home page and introduction section in browser windows", width: 2880, height: 1800, styled: true },
    title: "Trionova Innovations",
    service: "Backend & Deployment",
    category: ["laravel"],
    type: "Corporate IT services website",
    location: "India",
    year: "2026",
    url: "https://trionova.in/",
    // Light, to match the showcase image's background (shows around it in square boxes).
    tone: "#dde6f1",
    summary:
      "Corporate website for an IT services company, where I built the newsletter backend and managed the routing, server configuration and production deployments.",
    role: "Backend development, integrations, deployment",
    stack: ["PHP", "Laravel", "MySQL", "Brevo Email API", "Git", "Hostinger"],
    contributions: [
      "Developed a Laravel newsletter endpoint with the Brevo Email API, sending subscriber confirmations and admin notifications.",
      "Protected the endpoint with a honeypot, encrypted timestamps and rate limiting.",
      "Implemented duplicate submission prevention.",
      "Managed Laravel routing and the server configuration.",
      "Handled production deployment with Git, GitHub, SSH and Hostinger.",
    ],
    challenges: [
      {
        problem: "A public signup form is an easy target for bots and repeated submissions.",
        approach:
          "Layered checks on the server: a hidden honeypot field, an encrypted timestamp, rate limiting and a duplicate check before anything reaches Brevo.",
      },
    ],
    learnings: ["Spam protection works best in layers; no single check is enough on its own."],
    hasCaseStudy: true,
  },
  {
    slug: "trionova-hackathon",
    title: "Trionova Hackathon",
    service: "Registration & Payments",
    category: ["laravel"],
    type: "Event registration & payments",
    location: "India",
    year: "2026",
    // url: "https://trionova.co/", // TODO(Dhanush): domain has expired (now a GoDaddy for-sale page) — restore if it comes back
    // Dark blue, to match the showcase image's background.
    tone: "#13246e",
    cover: { src: "/images/work/trionova-hackathon/hackathon-showcase.webp", alt: "Trionova hackathon website pages, including the registration section", width: 2880, height: 1800, styled: true },
    summary:
      "Registration and payment platform for a hackathon: teams sign up with their members and pay the entry fee online through Cashfree.",
    role: "Backend development, database design, payment integration, deployment",
    stack: ["PHP", "Laravel", "Eloquent ORM", "MySQL", "Cashfree", "Google Sheets API"],
    contributions: [
      "Built Laravel registration workflows with dynamic team management.",
      "Designed relational MySQL models and migrations for teams and their members with Eloquent ORM.",
      "Implemented server-side form validation.",
      "Integrated Cashfree order creation with server-side payment verification.",
      "Handled Cashfree webhooks with HMAC-SHA256 signature validation, preventing duplicate transactions.",
      "Synced registration data to Google Sheets automatically through the Google Sheets API.",
      "Managed the production deployment and payment troubleshooting.",
    ],
    challenges: [
      {
        problem: "Teams have a variable number of members, all submitted in one form.",
        approach: "Dynamic member fields, validated on the server and stored as related team and member records through Eloquent.",
      },
      {
        problem: "Keeping registration and payment state consistent.",
        approach:
          "Verified each payment on the server and validated webhook signatures with HMAC-SHA256, so a payment is recorded only once.",
      },
    ],
    learnings: ["Payment flows need to be designed around failure cases first, not the happy path."],
    hasCaseStudy: true,
  },
];

export const featuredSlugs = [
  "vetora-solutions",
  "matrimony-project",
  "trionova-innovations",
  "trionova-hackathon",
];

export const categoryLabels: Record<ProjectCategory, string> = {
  laravel: "Laravel",
  node: "Node.js",
};

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function caseStudies() {
  return projects.filter((p) => p.hasCaseStudy);
}

export function nextCaseStudy(slug: string) {
  const list = caseStudies();
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}
