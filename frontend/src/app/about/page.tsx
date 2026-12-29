import type { Metadata } from "next";
import { site } from "@/content/site";
import { PillButton } from "@/components/ui/Buttons";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { AboutImage } from "@/components/about/AboutImage";
import { AnimatedDots, Globe } from "@/components/about/Globe";
import { SkillChip } from "@/components/about/SkillChip";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dhanush Lingam — a Junior Backend Developer in Coimbatore, India, with nearly a year of production experience in PHP, Laravel, Node.js, MySQL and PostgreSQL.",
  alternates: { canonical: "/about" },
};

const services = [
  {
    title: "Backend development",
    text: "Laravel and Node.js / Express applications, REST APIs, business logic, middleware, server-side validation and MySQL or PostgreSQL databases with Eloquent and Prisma.",
  },
  {
    title: "Payments & integrations",
    text: "Payment gateways like Cashfree and Razorpay with webhooks and signature verification, email through SMTP, Brevo and Resend, reCAPTCHA and the Google Sheets API.",
  },
  {
    title: "Deployment & security",
    text: "Production deployments with Git and SSH on Hostinger, GoDaddy, DigitalOcean, Render and Vercel, plus rate limiting, CORS, Helmet and spam protection.",
  },
];

/* Skills from Dhanush's resume (Dec 2026); keep this list honest — no levels or percentages. */
const skills: { group: string; items: string[]; learning?: boolean }[] = [
  { group: "Backend", items: ["PHP", "Laravel", "Node.js", "Express.js", "JavaScript", "TypeScript"] },
  {
    group: "API development",
    items: ["RESTful APIs", "Middleware", "Webhooks", "Error handling", "Server-side validation", "Zod"],
  },
  { group: "Databases & ORM", items: ["MySQL", "PostgreSQL", "Eloquent", "Prisma"] },
  {
    group: "Security & auth",
    items: ["HMAC signature verification", "Rate limiting", "CORS", "Helmet", "JWT & sessions (working knowledge)"],
  },
  {
    group: "Payments & integrations",
    items: ["Cashfree", "Razorpay", "SMTP", "Brevo", "Resend", "reCAPTCHA", "Google Sheets API", "GA4 / GTM"],
  },
  {
    group: "Deployment",
    items: ["Git & GitHub", "SSH", "Hostinger", "GoDaddy", "DigitalOcean", "Render", "Vercel", "Neon", "AWS (basic)"],
  },
  {
    group: "Also worked with",
    items: ["Postman", "VS Code", "Laragon", "Vite", "WordPress", "HTML & CSS", "Bootstrap", "Tailwind CSS", "jQuery", "React (working knowledge)"],
  },
];

const experience = [
  { company: "Trionova Innovations Pvt. Ltd.", role: "PHP Developer", period: "Jul 2026 – Dec 2026" },
  { company: "Trionova Technologies Pvt. Ltd.", role: "PHP Developer", period: "Jan 2026 – Jul 2026" },
  { company: "Atozerv India Pvt. Ltd.", role: "Web Developer Intern", period: "Feb 2025 – Jul 2025" },
];

/* From the resume (Dec 2026). */
const education = {
  school: "VSB College of Engineering Technical Campus",
  degree: "B.Tech, Information Technology · CGPA 8.3",
  period: "2021 – 2025",
};

/* Reference spacing: section = var(--section); "medium" containers are inset further. */
const SECTION = "var(--section)";
const MEDIUM = "mx-auto w-full max-w-[100rem] px-[var(--pad-md)]";

/** Four-point star used before the third service title. */
function Spark() {
  return (
    <svg viewBox="0 0 100 100" className="mr-[0.25em] inline-block w-[1em] -translate-y-[0.05em] fill-current" aria-hidden="true">
      <path d="M100 50C72.4 50 50 72.4 50 100 50 72.4 27.6 50 0 50 27.6 50 50 27.6 50 0c0 27.6 22.4 50 50 50Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <header className={MEDIUM} style={{ paddingTop: `calc(${SECTION} * 1.33 + 4rem)`, paddingBottom: SECTION }}>
        <h1 className="text-display max-w-[14em]">
          <SplitReveal as="span" className="block" text="Backends that keep" />
          <SplitReveal as="span" className="block" text="real businesses running" delay={0.05} />
        </h1>
      </header>

      {/* Line + globe */}
      <div className={`${MEDIUM} relative z-[5]`}>
        <div className="relative">
          <span data-reveal="line" className="block h-px w-full bg-line" />
          <div data-reveal="item" data-reveal-delay="0.3" className="group/ball absolute right-0 top-0 flex size-[clamp(9rem,12vw,11rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-accent max-[1000px]:-translate-x-[20%]">
            <span className="absolute inset-0 animate-ball-pulse opacity-0 transition-opacity duration-1000 ease-in-out group-hover/ball:opacity-100" />
            <Globe className="relative text-[clamp(0.9rem,1.1vw,1.1rem)]" />
          </div>
        </div>
      </div>

      {/* Intro text + portrait */}
      <section
        className="mx-auto flex w-full max-w-[100rem] flex-wrap px-[var(--pad)]"
        style={{ paddingTop: `calc(${SECTION} * .75)` }}
      >
        <div className="relative w-[35%] pl-[var(--pad)] pr-[calc(var(--pad)/2)] max-[840px]:w-full max-[840px]:px-0 max-[840px]:pt-[calc(var(--section)/4)]">
          <svg
            viewBox="0 0 14 14"
            className="absolute left-0 top-0 w-[0.9em] -rotate-45 max-[840px]:top-[calc(var(--section)/-4)] max-[840px]:rotate-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M1 1h12v12M13 1 1 13" transform="rotate(90 7 7)" />
          </svg>
          <p data-reveal="lines" className="-mt-[0.33em] leading-[1.66]">
            I&apos;m a Junior Backend Developer from {site.location}. Since January 2026 I&apos;ve built and maintained
            production web applications with PHP, Laravel, Node.js, MySQL and PostgreSQL — payment gateways,
            registration workflows, email services, integrations and deployments.
          </p>
          <p data-reveal="item" className="pt-[0.5em] leading-[1.66] opacity-[0.62]">
            It started with a web developer internship in 2025
            <AnimatedDots />
          </p>
          {site.resume ? (
            <div data-reveal="item" className="pt-[2em]">
              <PillButton href={site.resume} download>
                Download resume ↓
              </PillButton>
            </div>
          ) : null}
        </div>
        <div className="w-[65%] max-[840px]:w-full max-[840px]:pt-[calc(var(--section)/1.15)] max-[540px]:pt-[calc(var(--section)*.5)]">
          <div data-reveal="image" className="overflow-hidden">
            <AboutImage />
          </div>
        </div>
      </section>

      {/* Services, on light grey */}
      <section
        aria-labelledby="services"
        className="-mt-px bg-tile"
        style={{ paddingTop: `calc(${SECTION} * .75)`, paddingBottom: SECTION }}
      >
        <div className="mx-auto w-full max-w-[100rem] px-[var(--pad)]">
          <h2 id="services" data-reveal="item" className="text-headline" style={{ paddingBottom: `calc(${SECTION} / 2)` }}>
            I can help you with <AnimatedDots />
          </h2>
          <ol className="flex flex-wrap md:-ml-[calc(var(--pad)/1.5)]">
            {services.map((s, i) => (
              <li
                key={s.title}
                data-reveal="item"
                className="w-full pb-[calc(var(--section)*.5)] last:pb-0 md:w-1/3 md:pb-0 md:pl-[calc(var(--pad)/1.5)]"
              >
                <p className="hidden pb-[2em] text-[0.75rem] uppercase tracking-[0.05em] text-muted md:block">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <span data-reveal="line" data-reveal-delay="0.15" className="mb-[2em] block h-px w-full bg-line max-md:mb-[calc(var(--section)*.5)]" />
                <h3 className="text-lead">
                  {i === 2 ? <Spark /> : null}
                  {s.title}
                </h3>
                <p className="pt-[2em] leading-[1.66] max-md:pt-[calc(var(--gap)*.5)]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills — same row language as the work list: lines, numbers, hover dims the other rows */}
      <section aria-labelledby="skills" className={MEDIUM} style={{ paddingTop: SECTION }}>
        <div className="flex flex-wrap items-end justify-between gap-[1em]" style={{ paddingBottom: `calc(${SECTION} / 2)` }}>
          <h2 id="skills" data-reveal="item" className="text-headline">
            Tools I work with
          </h2>
          <p data-reveal="lines" data-reveal-delay="0.1" className="max-w-[22em] leading-[1.66] text-muted">
            What I&apos;ve used in production and project work. No ratings, no buzzwords.
          </p>
        </div>
        <ul className="group/list border-b border-line">
          {skills.map((s, i) => (
            <li
              key={s.group}
              data-reveal="item"
              className="group/row flex flex-wrap items-start border-t border-line py-[2em] transition-opacity duration-300 group-hover/list:opacity-[0.33] hover:!opacity-100"
            >
              <p className="hidden w-[10%] pt-[0.35em] text-[0.75rem] uppercase tracking-[0.05em] text-muted md:block">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="w-full text-lead leading-[1.2] md:w-[30%] md:pr-[1em]">
                <span className="inline-block transition-[translate] duration-300 ease-out md:group-hover/row:translate-x-[0.4em] motion-reduce:transition-none">
                  {s.group}
                  {s.learning ? <AnimatedDots /> : null}
                </span>
              </h3>
              <ul
                className={`flex w-full flex-wrap gap-[0.6em] pt-[1.25em] md:w-[60%] md:pt-0 ${s.learning ? "opacity-[0.62]" : ""}`}
                aria-label={s.group}
              >
                {s.items.map((item, j) => (
                  <SkillChip key={item} label={item} index={j} />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience split (the reference's award section, adapted) */}
      <section aria-labelledby="experience" className={MEDIUM} style={{ paddingBlock: SECTION }}>
        <div className="flex flex-wrap items-center">
          <div className="w-full md:w-1/2 md:pr-[calc(var(--pad)/2)]">
            <p data-reveal="item" className="pb-[var(--gap)] text-label text-muted">Experience</p>
            <ul className="border-b border-line">
              {experience.map((e) => (
                <li key={e.company} data-reveal="item" className="border-t border-line py-[2em]">
                  <p className="text-lead leading-[1.2]">{e.company}</p>
                  <div className="mt-3 flex justify-between gap-4 text-muted">
                    <span>{e.role}</span>
                    <span className="text-right">{e.period}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p data-reveal="item" className="pb-[var(--gap)] pt-[calc(var(--section)/3)] text-label text-muted">
              Education
            </p>
            <div data-reveal="item" className="border-y border-line py-[2em]">
              <p className="text-lead leading-[1.2]">{education.school}</p>
              <div className="mt-3 flex justify-between gap-4 text-muted">
                <span>{education.degree}</span>
                <span className="shrink-0 text-right">{education.period}</span>
              </div>
            </div>
          </div>
          <div className="w-full pt-[calc(var(--section)/2)] md:w-1/2 md:pb-[3em] md:pl-[calc(var(--pad)/2)] md:pt-0">
            <div
              data-reveal="item"
              className="mb-[calc(var(--section)/4)] flex size-[6em] items-center justify-center rounded-full border border-line text-muted"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-[40%]" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
              </svg>
            </div>
            <h2 id="experience" data-reveal="lines" className="text-headline">
              Production
              <br />
              since &apos;26
            </h2>
            <p data-reveal="lines" data-reveal-delay="0.1" className="mt-[1.5em] leading-[1.66]">
              Nearly a year of shipping and maintaining live web applications at Trionova — backend logic,
              payments, integrations and deployments, and learning from every deploy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
