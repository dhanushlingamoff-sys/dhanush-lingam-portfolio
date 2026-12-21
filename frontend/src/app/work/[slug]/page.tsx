import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getProject } from "@/content/projects";
import { RoundButton } from "@/components/ui/Buttons";
import { SplitReveal } from "@/components/ui/SplitReveal";
import Image from "next/image";
import { ProjectTile } from "@/components/work/ProjectTile";
import { FlowDiagram } from "@/components/work/FlowDiagram";

// Everything on a case study depends on the slug, so there is no shared shell worth prefetching across
// projects: let this route block on navigation instead of streaming a placeholder (Next.js instant-navigation check).
export const instant = false;

export function generateStaticParams() {
  return caseStudies().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

const SECTION = "var(--section)";
const MEDIUM = "mx-auto w-full max-w-[100rem] px-[var(--pad-md)]";
/** Same width as the main image. */
const WIDE = "mx-auto w-full max-w-[100rem] px-[var(--pad)]";

/** One column of the intro row: small label, line, list. */
function IntroCol({ label, items, inline }: { label: string; items: string[]; inline?: boolean }) {
  return (
    <div className="w-full max-[720px]:mb-[8vw] max-[720px]:last:mb-0 min-[721px]:w-[calc(33.333%-var(--gap))] min-[721px]:mr-[calc(var(--gap)*1.5)] min-[721px]:last:mr-0">
      <h2 data-reveal="item" className="text-label text-muted">{label}</h2>
      <span data-reveal="line" className="my-[1.75em_1.5em] mb-[1.5em] mt-[1.75em] block h-px w-full bg-line max-[720px]:mb-[3vw] max-[720px]:mt-[4.5vw]" />
      <ul data-reveal="item" data-reveal-delay="0.1">
        {items.map((item) => (
          <li key={item} className={inline ? "mr-[0.4em] inline-block" : undefined}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Written case-study block: label + line on the left third, content on the right. */
function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-wrap pb-[calc(var(--section)/2)]">
      <div className="w-full pb-6 md:w-1/3 md:pb-0 md:pr-[var(--gap)]">
        <h2 data-reveal="item" className="text-label text-muted">{label}</h2>
      </div>
      <div className="w-full md:w-2/3">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.hasCaseStudy) notFound();

  const roles = project.role.split(/,\s*/).map((r) => r.charAt(0).toUpperCase() + r.slice(1));
  const gallery = project.gallery ?? [];
  const desktopShots = gallery.filter((s) => s.device === "desktop");
  const mobileShots = gallery.filter((s) => s.device === "mobile");
  const whereWhen = [project.location ? `${project.location},` : null, project.year, project.status ? `(${project.status})` : null].filter(
    (v): v is string => Boolean(v),
  );

  return (
    <article>
      {/* Title */}
      <header className={MEDIUM} style={{ paddingTop: `calc(${SECTION} * 1.33 + 4rem)` }}>
        <SplitReveal as="h1" className="text-display" text={project.title} />
      </header>

      {/* Intro: three columns */}
      <div
        className={`${MEDIUM} flex flex-wrap`}
        style={{ paddingTop: `calc(${SECTION} / 1.75)`, paddingBottom: `calc(${SECTION} / 1.25)` }}
      >
        <IntroCol label="Role / Services" items={roles} />
        <IntroCol label="Stack" items={project.stack.length ? project.stack : [project.type]} inline />
        <IntroCol label="Location & year" items={whereWhen} inline />
      </div>

      {/* Main image with the live-site button on its corner */}
      <div className="mx-auto w-full max-w-[100rem] px-[var(--pad)] max-[720px]:px-0" style={{ paddingBottom: SECTION }}>
        <div className="relative">
          {project.url ? (
            <div className="absolute right-0 top-0 z-[2] -translate-x-1/2 -translate-y-1/2 max-[720px]:-translate-x-[10vw] max-[720px]:-translate-y-[130%]">
              <RoundButton href={project.url} external>
                Live site <span aria-hidden="true">↗</span>
              </RoundButton>
            </div>
          ) : null}
          {/* Shows project.cover when set (see ProjectTile) */}
          <div data-reveal="image" className="relative aspect-[1/0.6] overflow-hidden bg-[rgba(100,100,100,0.1)] max-[1000px]:aspect-[1/0.8] max-[720px]:aspect-square">
            <ProjectTile project={project} className="absolute inset-0" />
          </div>
        </div>
      </div>

      {/* Written case study */}
      <div className={MEDIUM}>
        <Block label="Overview">
          <p data-reveal="lines" className="text-lead">{project.summary}</p>
        </Block>
      </div>

      {/* Backend-only work: the flow diagram, full width like a screenshot */}
      {project.flow ? (
        <div className={`${WIDE} max-[720px]:px-0`} style={{ paddingBottom: `calc(${SECTION} / 2)` }}>
          <FlowDiagram flow={project.flow} />
        </div>
      ) : null}

      <div className={MEDIUM} style={{ paddingBottom: `calc(${SECTION} / 2)` }}>
        <Block label="What I did">
          <ul className="border-b border-line">
            {project.contributions.map((c) => (
              <li key={c} data-reveal="item" className="border-t border-line py-[1.25em] leading-[1.66]">
                {c}
              </li>
            ))}
          </ul>
        </Block>

        {project.challenges?.length ? (
          <Block label="Challenges & solutions">
            <ul className="border-b border-line">
              {project.challenges.map((c) => (
                <li key={c.problem} data-reveal="item" className="grid gap-3 border-t border-line py-[1.5em] md:grid-cols-2 md:gap-10">
                  <p className="leading-[1.66]">{c.problem}</p>
                  <p className="leading-[1.66] text-muted">{c.approach}</p>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}

        {project.learnings?.length ? (
          <Block label="Key learnings">
            <ul className="border-b border-line">
              {project.learnings.map((l) => (
                <li key={l} data-reveal="item" className="border-t border-line py-[1.25em] leading-[1.66]">
                  {l}
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
      </div>

      {/* Extra screenshots: desktop ones full width, mobile ones side by side, all on the project colour */}
      {gallery.length ? (
        <div className={`${WIDE} flex flex-col gap-[var(--gap)] max-[720px]:px-0`} style={{ paddingBottom: SECTION }}>
          {desktopShots.map((shot) => (
            <div key={shot.src} data-reveal="image" className="px-[8%] py-[6%]" style={{ backgroundColor: project.tone }}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 1000px) 80vw, 100vw"
                className="h-auto w-full rounded-[0.5rem] shadow-[0_1.5rem_4rem_rgba(0,0,0,0.3)]"
              />
            </div>
          ))}
          {mobileShots.length ? (
            <div data-reveal="image" className="flex justify-center gap-[4%] px-[8%] py-[6%]" style={{ backgroundColor: project.tone }}>
              {mobileShots.map((shot) => (
                <Image
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1000px) 25vw, 33vw"
                  className="h-auto w-[min(28%,22rem)] rounded-[1.25rem] shadow-[0_1.5rem_4rem_rgba(0,0,0,0.3)]"
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
