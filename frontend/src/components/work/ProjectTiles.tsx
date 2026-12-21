import type { Project } from "@/content/projects";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ProjectTile } from "./ProjectTile";

/**
 * Two-column project tiles (one column on phones): square image, title, line,
 * services and year. Place inside a container that sets --edge padding.
 */
export function ProjectTiles({ projects }: { projects: Project[] }) {
  return (
    <ul className="-mx-[calc(var(--edge)*0.25)] flex flex-wrap pt-[var(--gap)] max-[620px]:mx-0">
      {projects.map((p) => {
        const tile = (
          <>
            <div data-reveal="image" className="relative mb-[var(--gap)] aspect-square overflow-hidden bg-tile">
              <ProjectTile
                project={p}
                className="absolute inset-0 transition-[scale] duration-700 ease-[var(--ease-out-expo)] group-hover/tile:scale-[1.025] max-[620px]:group-hover/tile:scale-100"
              />
            </div>
            <h3 data-reveal="item" className="pb-[calc(var(--gap)/2)] text-lead leading-none max-lg:text-[calc(clamp(1.55rem,2.3vw,2.5rem)*1.125)]">
              <span className="block py-[0.1em]">{p.title}</span>
            </h3>
            <span data-reveal="line" className="mb-[calc(var(--gap)/2)] block h-px w-full bg-line" />
            <div data-reveal="item" className="flex">
              <p className="w-[70%]">{p.service}</p>
              <p className="w-[30%] text-right">{p.status ? "In progress" : p.year}</p>
            </div>
          </>
        );
        return (
          <li
            key={p.slug}
            className="w-1/2 px-[calc(var(--edge)*0.25)] pb-[var(--section)] max-[620px]:w-full max-[620px]:px-0"
          >
            {p.hasCaseStudy ? (
              <TransitionLink href={`/work/${p.slug}`} className="group/tile block">
                {tile}
              </TransitionLink>
            ) : (
              <div className="group/tile">{tile}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
