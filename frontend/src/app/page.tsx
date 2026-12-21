import { featuredSlugs, getProject, projects, type Project } from "@/content/projects";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PillButton } from "@/components/ui/Buttons";
import { ProjectList } from "@/components/work/ProjectList";
import { ProjectTiles } from "@/components/work/ProjectTiles";

export default function Home() {
  const featured = featuredSlugs.map(getProject).filter((p): p is Project => Boolean(p));

  return (
    <>
      <Hero />
      <Intro />

      {/* Recent work: big rows on desktop, the first two as tiles below 1024px (like the reference) */}
      <section
        aria-labelledby="recent-work"
        className="container-site"
        style={{ ["--edge" as string]: "var(--pad)" }}
      >
        <h2
          id="recent-work"
          data-reveal="item"
          className="pb-[var(--gap)] text-label text-muted max-lg:sr-only lg:pl-[var(--edge)]"
        >
          Recent work
        </h2>
        <div className="hidden lg:block">
          <ProjectList projects={featured} />
        </div>
        <div className="lg:hidden">
          <ProjectTiles projects={featured.slice(0, 2)} />
        </div>
      </section>

      <div className="flex justify-center pb-[calc(var(--section)-2.5vw)] lg:pt-[calc(var(--section)/2)]">
        <div data-reveal="item">
        <PillButton href="/work">
          More work <sup className="text-[0.7em] opacity-60">{projects.length}</sup>
        </PillButton>
        </div>
      </div>
    </>
  );
}
