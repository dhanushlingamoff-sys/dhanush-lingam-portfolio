"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { site } from "@/content/site";
import { getProject, nextCaseStudy, projects } from "@/content/projects";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { Magnetic } from "@/components/ui/Magnetic";
import { PillButton, RoundButton } from "@/components/ui/Buttons";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ProjectTile } from "@/components/work/ProjectTile";
import { LocalTime } from "./LocalTime";

const SECTION = "var(--section)";
const GAP = "var(--gap)";
const MEDIUM = "mx-auto w-full max-w-[100rem] px-[var(--pad-md)]";

/** Text link whose underline grows in from the left on hover. */
function UnderlineLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <Magnetic strength={0.2}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="relative block px-[calc(var(--gap)*0.5)] py-[0.25em] after:absolute after:bottom-0 after:left-[calc(var(--gap)*0.5)] after:right-[calc(var(--gap)*0.5)] after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-[scale] after:duration-500 after:ease-[var(--ease-out-expo)] hover:after:origin-left hover:after:scale-x-100"
      >
        {children}
      </a>
    </Magnetic>
  );
}

/**
 * Bottom row of every footer: version and local time on the left, socials on the right.
 * On phones the socials come first, followed by a line.
 */
export function FooterBar({ tight = false, className }: { tight?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:justify-between",
        "sm:pb-[calc(var(--gap)/1.75)] sm:pl-[var(--gap)] sm:pr-[calc(var(--gap)/1.33)]",
        tight ? "sm:pt-0" : "sm:pt-[calc(var(--section)/1.3)]",
        "max-sm:pb-[calc(var(--gap)/1.75)] max-sm:pt-[5vh]",
        className,
      )}
    >
      <div className="flex max-sm:order-2 max-sm:px-[var(--pad)] max-sm:pb-[calc(var(--gap)*0.75)]">
        <div className="pr-[var(--gap)]">
          <p className="mb-[1.5em] text-label text-white/50">Version</p>
          <p className="text-[0.85em] max-sm:text-base">{site.edition} © Edition</p>
        </div>
        <div>
          <p className="mb-[1.5em] text-label text-white/50">Local time</p>
          <p className="text-[0.85em] max-sm:text-base">
            <LocalTime />
          </p>
        </div>
      </div>

      <div className="max-sm:order-1 max-sm:px-[calc(var(--pad)-var(--gap)*0.333)] max-sm:pb-[calc(var(--section)/3)]">
        <p className="mb-[1em] pl-[calc(var(--gap)*0.5)] text-label text-white/50">Socials</p>
        <ul className="flex flex-wrap text-[0.85em] max-sm:text-base">
          {site.socials.map((s) => (
            <li key={s.label} className="inline-flex">
              <UnderlineLink href={s.href} external>
                {s.label}
              </UnderlineLink>
            </li>
          ))}
        </ul>
        <span className="mx-[calc(var(--gap)*0.333)] mt-[var(--gap)] block h-px bg-white/20 sm:hidden" />
      </div>
    </div>
  );
}

/** Small round portrait that sits inline in the big heading. */
function InlineAvatar() {
  return (
    <span
      aria-hidden="true"
      className="relative mr-[0.125em] inline-flex size-[0.85em] translate-y-[0.09em] overflow-hidden rounded-full bg-hero align-baseline max-[720px]:size-[0.95em] max-[720px]:translate-y-[0.1em]"
    >
      {site.photo ? <Image src={site.photo} alt="" fill sizes="128px" className="object-cover object-top" /> : null}
    </span>
  );
}

/**
 * Dark footer modelled on the reference: a white curve above it flattens as you scroll,
 * the content slides up from behind, and the "Get in touch" button drifts sideways.
 * The contact page renders only FooterBar; case studies get the "Next case" version.
 */
export function Footer() {
  const pathname = usePathname();

  // The contact page has its own footer bar. Return before any animation hook runs, so GSAP is
  // never set up without an element to work in.
  if (pathname === "/contact") return null;

  return <SiteFooter pathname={pathname} />;
}

function SiteFooter({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scrollTrigger = { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true };
        // Not every footer variant has every part (the case-study footer has no round button): skip missing ones.
        const scrub = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
          const targets = ref.current?.querySelectorAll(selector);
          if (targets?.length) gsap.fromTo(targets, from, { ...to, ease: "none", scrollTrigger });
        };
        scrub("[data-footer-inner]", { yPercent: -30 }, { yPercent: 0 });
        scrub("[data-footer-curve]", { height: "10vh" }, { height: 0 });
        scrub("[data-footer-btn]", { x: "-8vw" }, { x: 0 });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [pathname] },
  );

  // Case study pages end with a "Next case" link instead of the call to action.
  const caseSlug = /^\/work\/([^/]+)\/?$/.exec(pathname)?.[1];
  const current = caseSlug ? getProject(caseSlug) : undefined;
  const next = current?.hasCaseStudy ? nextCaseStudy(current.slug) : undefined;

  return (
    <footer ref={ref} className="relative overflow-hidden bg-[#0f1012] text-white">
      {/* White curve hanging over the top edge */}
      <div
        data-footer-curve
        aria-hidden="true"
        className="absolute -left-[10%] top-0 z-10 h-0 w-[120%] -translate-y-px rounded-b-[50%] bg-paper"
      />

      <div data-footer-inner className="bg-dark">
        {next ? <CaseFooterContent next={next} total={projects.length} /> : <DefaultFooterContent />}
      </div>

      {/* Soft shadow at the top as the footer slides in */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-dark to-transparent opacity-75"
        style={{ height: `calc(${SECTION} * .75)` }}
      />
    </footer>
  );
}

function DefaultFooterContent() {
  return (
    <>
      <div className={MEDIUM} style={{ paddingTop: SECTION }}>
        {/* Heading + arrow */}
        <div className="relative max-[720px]:pb-[calc(var(--section)*.75)]" style={{ paddingBottom: `calc(${SECTION} / 2)` }}>
          <svg
            viewBox="0 0 14 14"
            className="absolute bottom-[calc(var(--gap)*1.5)] right-0 w-[0.9em] max-[720px]:bottom-[1em]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M3 1h10v10M13 1 1 13" transform="rotate(180 7 7)" />
          </svg>
          <h2 className="text-display">
            <span className="block">
              <InlineAvatar />
              Let&apos;s work
            </span>
            <span className="block">together</span>
          </h2>
        </div>

        {/* Line with the round button hanging off it */}
        <div className="relative pb-[calc(var(--section)*.475)] max-[900px]:pb-[calc(var(--section)*.75)] max-[720px]:pb-[calc(var(--section)*1.25)]">
          <span className="block h-px w-full bg-white/20" />
          <div className="absolute right-0 top-0 z-20 -translate-x-1/2 -translate-y-1/2 max-[720px]:-translate-x-[20%]">
            <div data-footer-btn>
              <RoundButton href="/contact" tone="accent">
                Get in touch
              </RoundButton>
            </div>
          </div>
        </div>

        {/* Email / phone pills */}
        <div className="flex gap-[0.5em] max-[720px]:flex-col max-[720px]:gap-[0.75em] max-[720px]:pb-[calc(var(--section)/5)]">
          <PillButton href={`mailto:${site.email}`} onDark className="max-[720px]:w-full max-[720px]:justify-center">
            {site.email}
          </PillButton>
          {site.phone ? (
            <PillButton
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              onDark
              className="max-[720px]:w-full max-[720px]:justify-center"
            >
              {site.phone}
            </PillButton>
          ) : null}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[100rem]">
        <FooterBar />
      </div>
    </>
  );
}

/** Reference case footer: big centred "Next case" title, a tile that peeks up on hover, then "All work". */
function CaseFooterContent({ next, total }: { next: NonNullable<ReturnType<typeof nextCaseStudy>>; total: number }) {
  return (
    <>
      <div className={MEDIUM} style={{ paddingTop: SECTION }}>
        <TransitionLink
          href={`/work/${next.slug}`}
          className="group/next relative block text-center max-[720px]:!pb-[13em]"
          style={{ paddingBottom: `calc(${SECTION} / 1.25)` }}
        >
          <p className="text-white/50" style={{ marginBottom: `calc(${SECTION} / 4)` }}>
            Next case
          </p>
          <h2 className="text-display-xl transition-opacity duration-700 ease-[var(--ease-out-expo)] md:group-hover/next:opacity-25">
            {next.title}
          </h2>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 z-[2] block aspect-[2/1] w-[calc(clamp(10rem,27.5vw,25rem)*.9)] -translate-x-1/2 overflow-hidden max-[1000px]:w-[40vw] max-[720px]:w-[50vw] max-[540px]:aspect-[5/3] max-[540px]:w-[70vw]"
          >
            <span className="absolute inset-x-0 top-0 block aspect-[1/0.85] translate-y-[30%] transition-[translate] duration-700 ease-[var(--ease-out-expo)] group-hover/next:translate-y-0 max-[1000px]:translate-y-[20%] max-[720px]:translate-y-0">
              <ProjectTile project={next} className="h-full w-full" />
            </span>
          </span>
        </TransitionLink>

        <span className="block h-px w-full bg-white/20" />

        <div className="flex justify-center max-[720px]:pb-[var(--section)]" style={{ paddingTop: GAP }}>
          <PillButton href="/work" onDark>
            All work <sup className="text-[0.7em] opacity-60">{total}</sup>
          </PillButton>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[100rem]">
        <FooterBar className="sm:!pt-[calc(var(--section)/1.9)]" />
      </div>
    </>
  );
}
