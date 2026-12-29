import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/**
 * The project's visual, filling whatever box the caller gives it (tiles, hover preview,
 * case-study main image, next-case footer). In order of preference:
 * 1. `cover` screenshot, framed on the project colour (or edge to edge, if it's `styled`);
 * 2. `flow` diagram, as a compact chain of steps (backend-only work);
 * 3. the title on the project colour (placeholder).
 * Sizes use container units, so it looks the same in a small square and a wide banner.
 */
export function ProjectTile({
  project,
  className,
  fit = "frame",
}: {
  project: Project;
  className?: string;
  /** "frame": screenshot framed on the project colour. "cover": the hover-card thumbnail (light ground, 85% screenshot). */
  fit?: "frame" | "cover";
}) {
  return (
    <div
      className={cn("flex items-center justify-center overflow-hidden text-white [container-type:size]", className)}
      style={{ backgroundColor: project.tone }}
    >
      {project.cover && fit === "cover" ? (
        /* Reference hover thumbnail: soft light-grey ground, screenshot at 85% width, square corners. */
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#e6e7e8_0%,#f3f3f3_55%,#ebebec_100%)]">
          <div className="relative aspect-[16/10] w-[85%]">
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="(min-width: 1600px) 27.75rem, 24vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      ) : project.cover?.styled ? (
        /* Already designed with its own frame and background: no second frame. The whole image always shows
           (boxes are often square); a blurred copy of it fills the leftover space. Same URL, so one download. */
        <>
          <Image src={project.cover.src} alt="" fill sizes="(min-width: 1000px) 70vw, 100vw" className="scale-125 object-cover opacity-50 blur-2xl" />
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1000px) 70vw, 100vw"
            className="object-contain"
          />
        </>
      ) : project.cover ? (
        <div className="relative aspect-[16/10] w-[min(80cqw,calc(78cqh*1.6))] overflow-hidden rounded-[max(4px,0.8cqmin)] shadow-[0_2cqmin_6cqmin_rgba(0,0,0,0.3)]">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1000px) 70vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : project.flow ? (
        <FlowChain steps={project.flow.highlights} />
      ) : (
        <div className="p-6 text-center">
          <p className="text-[clamp(1.25rem,2vw,1.75rem)] tracking-tight">{project.title}</p>
          <p className="mt-2 text-sm text-white/75">{project.type}</p>
        </div>
      )}
    </div>
  );
}

/** Compact flow for tiles: pills joined by a line; the last step is highlighted. */
function FlowChain({ steps }: { steps: string[] }) {
  return (
    <ol className="relative flex flex-col items-center gap-[3.2cqmin] text-[max(0.7rem,4.2cqmin)] leading-none" aria-label="Payment flow">
      <span aria-hidden="true" className="absolute inset-y-[1em] left-1/2 w-px -translate-x-1/2 bg-white/30" />
      {steps.map((step, i) => (
        <li
          key={step}
          className={cn(
            "relative whitespace-nowrap rounded-full px-[1.1em] py-[0.65em]",
            i === steps.length - 1
              ? "bg-accent text-white"
              : "bg-dark shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]",
          )}
        >
          {step}
        </li>
      ))}
    </ol>
  );
}
