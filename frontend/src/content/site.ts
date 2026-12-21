/**
 * Site-wide personal details.
 * TODO(Dhanush): replace every value marked TODO before going live.
 */
export const site = {
  name: "Dhanush Lingam",
  shortName: "Dhanush",
  role: "Junior Backend Developer",
  location: "Tamil Nadu, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  edition: "2026",

  // Set NEXT_PUBLIC_SITE_URL in Vercel. Fallbacks: the free Vercel address in production, localhost elsewhere.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_ENV === "production" ? "https://dhanushlingam.vercel.app" : "http://localhost:3000"),

  description:
    "Junior Backend Developer from Tamil Nadu, India, building and maintaining production web applications with PHP, Laravel and MySQL — payments, integrations and performance-tuned websites.",

  /** Transparent cut-out portrait in /public/images (null hides photo slots). */
  photo: "/images/dhanush-hero-v2.png" as string | null,
  /** About page portrait (shown in full). Rename the file when replacing it, so browsers don't serve a cached copy. */
  aboutPhoto: "/images/dhanush-about-v2.png" as string | null,

  email: "dhanushlingamoff@gmail.com",
  phone: "+91 63833 41193" as string | null,
  resume: "/resume.pdf", // TODO(Dhanush): replace with the updated resume

  socials: [
    { label: "GitHub", href: "https://github.com/dhanushlingamoff-sys" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanush-lingam-501683250/" },
  ],
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
] as const;

export const allPages = [{ href: "/", label: "Home" }, ...navLinks] as const;

/** Label shown on the page-transition curtain for a given path. */
export function pageLabel(pathname: string): string {
  if (pathname === "/") return "Home";
  const match = allPages.find((p) => p.href !== "/" && pathname.startsWith(p.href));
  return match?.label ?? "Dhanush Lingam";
}
