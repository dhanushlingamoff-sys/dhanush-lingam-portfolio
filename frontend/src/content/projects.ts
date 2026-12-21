/**
 * Project content. Facts here come from docs/BRIEF.md only —
 * no invented metrics, clients or outcomes.
 */

export type ProjectCategory = "backend" | "frontend" | "performance";

/**
 * A screenshot in /public/images/work/<slug>/. Only use screenshots of public pages,
 * with the client's / employer's approval. Desktop: 2880 × 1800 (1440 × 900 at 2×).
 * Mobile: 780 × 1688 (390 × 844 at 2×).
 */
export type Screenshot = { src: string; alt: string; width: number; height: number };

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
    // TODO(Dhanush): TEMPORARY screenshots of the public site, not yet approved. Replace with approved images before deploy.
    cover: { src: "/images/work/vetora-solutions/temp-desktop.webp", alt: "Vetora Solutions home page on desktop", width: 2880, height: 1800 },
    gallery: [{ src: "/images/work/vetora-solutions/temp-mobile.webp", alt: "Vetora Solutions home page on mobile", width: 780, height: 1688, device: "mobile" }],
    title: "Vetora Solutions",
    service: "Performance & Development",
    category: ["performance", "backend"],
    type: "IT services website · Australia",
    location: "Australia",
    year: "2026",
    url: "https://vetora.au/",
    tone: "#2f3a4a",
    summary:
      "Business and technology service website for an Australian IT services company, where I worked on development, integrations and a sustained round of performance and technical-SEO work.",
    role: "Development, performance optimisation, technical SEO",
    stack: ["PHP", "Laravel", "Blade", "JavaScript", "MySQL", "Bootstrap", "GSAP", "Lenis", "WordPress"],
    contributions: [
      "Developed and maintained business and technology service pages.",
      "Worked on contact form processing and email integrations.",
      "Integrated Google Analytics and Google Tag Manager, including tracking for successful form submissions.",
      "Optimised loading speed and Core Web Vitals across multiple pages, tested with PageSpeed Insights.",
      "Reduced render-blocking resources and implemented critical CSS.",
      "Optimised font loading, JavaScript execution, image loading and third-party scripts.",
      "Tuned smooth scrolling and animations so they stay smooth without hurting performance.",
      "Ran technical SEO audits and improvements; maintained the WordPress blog.",
    ],
    challenges: [
      {
        problem: "Animation-heavy pages competing with fast first paint.",
        approach:
          "Deferred non-critical scripts, inlined critical CSS and kept smooth-scroll and GSAP work from blocking the main thread.",
      },
      {
        problem: "Third-party tags (analytics, tag manager) adding weight to every page.",
        approach: "Loaded third-party scripts after the main content and tracked only meaningful events such as successful form submissions.",
      },
    ],
    learnings: [
      "Performance is a set of small, measurable decisions — fonts, images, scripts — not a single fix.",
      "Measure page by page; the slowest template usually isn't the home page.",
    ],
    hasCaseStudy: true,
  },
  {
    slug: "matrimony-project",
    title: "Matrimony Project",
    service: "Payment integration",
    category: ["backend"],
    type: "Mobile app backend · Client project",
    location: "India",
    year: "2026",
    // url: TODO(Dhanush): Play Store / App Store link, if public
    tone: "#3d3450",
    summary:
      "Payment integration for a client's matrimony mobile app: the Node.js and Express backend that takes a user from choosing a premium plan to a verified Razorpay payment and an active subscription.",
    role: "Backend development, payment integration",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Razorpay"],
    contributions: [
      "Built the payment order API that creates Razorpay orders when a user buys a premium plan.",
      "Verified payments on the server using Razorpay signature verification and webhooks.",
      "Activated the user's premium plan automatically once a payment was confirmed.",
      "Saved payment transactions in PostgreSQL.",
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
        { from: 1, to: 2, label: "Create order" },
        { from: 1, to: 0, label: "Return order details" },
        { from: 0, to: 2, label: "User pays in Razorpay checkout" },
        { from: 0, to: 1, label: "Send payment ID + signature" },
        { from: 1, to: 1, label: "Verify signature" },
        { from: 2, to: 1, label: "Webhook: payment confirmed" },
        { from: 1, to: 3, label: "Save transaction" },
        { from: 1, to: 3, label: "Activate premium plan" },
      ],
      highlights: ["Premium plan", "Razorpay order", "Payment", "Signature verified", "Premium active"],
      note: "Simplified view of the backend I built. No client name, data or code is shown.",
    },
    hasCaseStudy: true,
  },
  {
    slug: "trionova-innovations",
    // TODO(Dhanush): TEMPORARY screenshots of the public site, not yet approved. Replace with approved images before deploy.
    cover: { src: "/images/work/trionova-innovations/temp-desktop.webp", alt: "Trionova Innovations home page on desktop", width: 2880, height: 1800 },
    gallery: [{ src: "/images/work/trionova-innovations/temp-mobile.webp", alt: "Trionova Innovations home page on mobile", width: 780, height: 1688, device: "mobile" }],
    title: "Trionova Innovations",
    service: "Development & Integrations",
    category: ["backend", "performance"],
    type: "Corporate IT services website",
    location: "India",
    year: "2026",
    url: "https://trionova.in/",
    tone: "#3a3f8f",
    summary:
      "Corporate website for an IT services company. I developed and maintained backend features, fixed enquiry delivery, and handled updates, SEO and deployment.",
    role: "Backend development, integrations, maintenance, deployment",
    stack: ["PHP", "Laravel", "Blade", "JavaScript", "MySQL", "Vite", "Bootstrap", "GSAP", "WordPress"],
    contributions: [
      "Developed and maintained the corporate website and its service pages.",
      "Resolved contact form submission issues.",
      "Integrated Microsoft email services for website enquiries.",
      "Implemented and maintained backend functionality.",
      "Performed technical SEO improvements and optimised loading performance.",
      "Resolved production issues and maintained the WordPress blog.",
      "Handled website updates and deployment.",
    ],
    challenges: [
      {
        problem: "Website enquiries not reliably reaching the team.",
        approach: "Fixed the contact form flow and moved enquiry delivery onto Microsoft email services.",
      },
    ],
    learnings: ["Production support is mostly careful diagnosis: reproduce, isolate, then fix."],
    hasCaseStudy: true,
  },
  {
    slug: "trionova-hackathon",
    title: "Trionova Hackathon",
    service: "Backend & Payments",
    category: ["backend"],
    type: "Event registration & payments",
    location: "India",
    year: "2026",
    // url: "https://trionova.co/", // TODO(Dhanush): domain has expired (now a GoDaddy for-sale page) — restore if it comes back
    tone: "#1f5f5b",
    summary:
      "Registration website for a hackathon: teams sign up with their members and pay the entry fee online through Cashfree.",
    role: "Backend development, database design, payment integration",
    stack: ["PHP", "Laravel", "JavaScript", "MySQL", "Cashfree Payment Gateway"],
    contributions: [
      "Built team registration with dynamic team-member input fields.",
      "Designed the database structure for teams and their members.",
      "Implemented server-side form validation.",
      "Integrated the Cashfree payment gateway: payment creation and transaction processing.",
      "Implemented redirection after a successful payment.",
      "Tested the payment integration in the development environment.",
      "Worked on deployment and payment-related troubleshooting.",
    ],
    challenges: [
      {
        problem: "Teams have a variable number of members, all submitted in one form.",
        approach: "Dynamic member fields on the frontend, validated on the server and stored as related team and member records.",
      },
      {
        problem: "Keeping registration and payment state consistent.",
        approach: "Created the payment from the stored registration and handled the gateway's redirect to confirm the result.",
      },
    ],
    learnings: ["Payment flows need to be designed around failure cases first, not the happy path."],
    hasCaseStudy: true,
  },
  {
    slug: "cosom-tax-solutions",
    // TODO(Dhanush): TEMPORARY screenshots of the public site, not yet approved. Replace with approved images before deploy.
    cover: { src: "/images/work/cosom-tax-solutions/temp-desktop.webp", alt: "Cosomtax Solution home page on desktop", width: 2880, height: 1800 },
    gallery: [{ src: "/images/work/cosom-tax-solutions/temp-mobile.webp", alt: "Cosomtax Solution home page on mobile", width: 780, height: 1688, device: "mobile" }],
    title: "Cosom Tax Solutions",
    service: "Development & SEO",
    category: ["performance"],
    type: "Tax & accounting services website",
    location: "India",
    year: "2026",
    url: "https://cosomtaxsolution.com/",
    tone: "#4b5a3a",
    summary: "Website for a professional tax and accounting services firm, where I worked on development, maintenance and SEO.",
    role: "Development, maintenance, SEO, deployment",
    stack: ["Next.js"],
    contributions: [
      "Worked on website development and maintenance.",
      "Developed and maintained service-related pages.",
      "Worked on SEO improvements, including structured data and schema markup.",
      "Worked on hosting and deployment.",
    ],
    hasCaseStudy: true,
  },
  {
    slug: "fitness-savage-mushroom",
    title: "Fitness Savage Mushroom",
    service: "Website development",
    category: ["frontend"],
    type: "Fitness brand website",
    location: null, // TODO(Dhanush): confirm client location
    year: "2026",
    tone: "#6b3a3a",
    summary: "Fitness brand website — my involvement was limited to the website itself.",
    role: "Website development, responsive layouts, maintenance",
    stack: [], // TODO(Dhanush): confirm stack and public URL
    contributions: [
      "Worked on website development, responsive layouts and content.",
      "Contributed to website maintenance and deployment.",
    ],
    hasCaseStudy: false,
  },
];

export const featuredSlugs = [
  "vetora-solutions",
  "matrimony-project",
  "trionova-innovations",
  "trionova-hackathon",
];

export const categoryLabels: Record<ProjectCategory, string> = {
  backend: "Backend",
  frontend: "Frontend",
  performance: "Performance & SEO",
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
