"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { HoverPreview, type HoverPreviewHandle } from "./HoverPreview";

type Props = {
  projects: Project[];
  /**
   * "large": home page, big titles, title 70% / services 30%.
   * "small": work page, Client / Location / Services / Year columns.
   */
  variant?: "large" | "small";
};

/** Same inset the reference uses for the first and last column. */
const EDGE = { ["--edge" as string]: "clamp(1.25rem,5vw,4.5rem)" };

/**
 * Work list modelled on the reference: thin lines between rows; the hovered
 * row fades to 33% while its title nudges left and its details nudge right;
 * a square preview and a "View" circle follow the cursor.
 */
export function ProjectList({ projects, variant = "large" }: Props) {
  const previewRef = useRef<HoverPreviewHandle>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [pressed, setPressed] = useState(false);
  const small = variant === "small";

  // Like the reference: track the cursor everywhere, and when the page scrolls under a still cursor,
  // work out which row is now beneath it (the card switches project, or closes when the list has gone).
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let last: { x: number; y: number } | null = null;
    const hitTest = () => {
      if (!last || !listRef.current) return;
      const el = document.elementFromPoint(last.x, last.y);
      const row = el?.closest<HTMLElement>("[data-row]");
      setActive(row && listRef.current.contains(row) ? Number(row.dataset.row) : null);
    };
    const onMove = (e: PointerEvent) => {
      last = { x: e.clientX, y: e.clientY };
      previewRef.current?.move(e.clientX, e.clientY);
    };
    const onUp = () => setPressed(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", hitTest, { passive: true });
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", hitTest);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const cols = small ? "md:grid-cols-[44%_20%_22%_14%]" : "md:grid-cols-[70%_30%]";
  const nudge = "transition-[translate] duration-300 ease-out";

  return (
    <div style={EDGE}>
      {small ? (
        <div className={cn("hidden pb-[clamp(1.5rem,4vw,2.5rem)] md:grid", cols)}>
          {["Client", "Location", "Services", "Year"].map((h, i) => (
            <p
              key={h}
              className={cn("text-label text-muted", i === 0 && "pl-[var(--edge)]", i === 3 && "pr-[var(--edge)] text-right")}
            >
              {h}
            </p>
          ))}
        </div>
      ) : null}

      <ul
        ref={listRef}
        className="border-b border-line"
        onPointerLeave={() => setActive(null)}
        onPointerDown={() => setPressed(true)}
      >
        {projects.map((project, i) => {
          const title = (
            <h3
              className={cn(
                nudge,
                "group-hover/row:-translate-x-[calc(var(--edge)*0.1)]",
                small ? "text-lead leading-none" : "text-work",
              )}
            >
              <span className="block py-[0.1em]">{project.title}</span>
            </h3>
          );
          const detail = (text: string) => (
            <p className={cn(nudge, "group-hover/row:translate-x-[calc(var(--edge)*0.1)]")}>{text}</p>
          );

          const row = small ? (
            <div className={cn("grid items-center gap-y-2 px-[var(--edge)] py-[2em] md:px-0", cols)}>
              <div className="md:pl-[var(--edge)]">{title}</div>
              <div className="text-muted md:pt-[0.25em] md:text-ink">{detail(project.location ?? "—")}</div>
              <div className="text-muted md:pt-[0.25em] md:text-ink">{detail(project.service)}</div>
              <div className="text-muted md:pr-[var(--edge)] md:pt-[0.25em] md:text-right md:text-ink">
                {detail(project.status ? "In progress" : project.year)}
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "grid items-center gap-y-2 px-[var(--edge)] pb-[calc(clamp(5rem,21vh,12rem)/3)] pt-[calc(clamp(5rem,21vh,12rem)/3.5)] md:px-0",
                cols,
              )}
            >
              <div className="md:pl-[var(--edge)]">{title}</div>
              <div className="md:pl-[clamp(1.5rem,4vw,2.5rem)] md:pr-[calc(var(--edge)*0.5)] md:pt-[1em]">
                {detail(project.service)}
              </div>
            </div>
          );

          const rowClass = "group/row block transition-opacity duration-300 hover:opacity-[0.33]";

          return (
            <li key={project.slug} data-row={i} className="border-t border-line" onPointerEnter={() => setActive(i)}>
              {project.hasCaseStudy ? (
                <TransitionLink href={`/work/${project.slug}`} className={rowClass}>
                  {row}
                </TransitionLink>
              ) : (
                <div className={rowClass}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>

      <HoverPreview ref={previewRef} projects={projects} active={active} pressed={pressed} />
    </div>
  );
}
