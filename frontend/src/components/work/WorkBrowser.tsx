"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { categoryLabels, type Project, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProjectList } from "./ProjectList";
import { ProjectTiles } from "./ProjectTiles";

type Filter = "all" | ProjectCategory;
type View = "list" | "grid";

/** Reference "btn-normal": inset 1px border; a dark circle rises on hover and stays when active. */
function FilterButton({
  active,
  onClick,
  label,
  className,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Magnetic strength={0.2}>
      <button
        type="button"
        aria-pressed={active}
        aria-label={label}
        onClick={onClick}
        className={cn(
          "group/btn relative isolate flex h-[4.25em] items-center justify-center overflow-hidden rounded-full shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors duration-300",
          active ? "text-white" : "text-ink hover:text-white focus-visible:text-white",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute -left-1/4 -top-1/2 -z-10 h-[200%] w-[150%] rounded-[50%] bg-dark transition-[translate] duration-500 ease-[var(--ease-out-expo)]",
            active ? "translate-y-0" : "translate-y-full group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0",
          )}
        />
        {children}
      </button>
    </Magnetic>
  );
}

const FADE_OUT_MS = 300;

/** Work page: category filters + list/tiles toggle, modelled on the reference. */
export function WorkBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>("list");
  // What is on screen. It lags behind the buttons by the fade-out.
  const [shown, setShown] = useState<{ filter: Filter; view: View }>({ filter: "all", view: "list" });
  const [fading, setFading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const change = (next: { filter: Filter; view: View }) => {
    setFilter(next.filter);
    setView(next.view);
    if (timer.current) clearTimeout(timer.current);
    setFading(true);
    timer.current = setTimeout(() => {
      setShown(next);
      setFading(false);
    }, FADE_OUT_MS);
  };

  const filters: { id: Filter; label: string; count?: number }[] = [
    { id: "all", label: "All" },
    ...(Object.keys(categoryLabels) as ProjectCategory[]).map((id) => ({
      id,
      label: categoryLabels[id],
      count: projects.filter((p) => p.category.includes(id)).length,
    })),
  ];
  const active = shown.filter;
  const visible = active === "all" ? projects : projects.filter((p) => p.category.includes(active));
  const fadeKey = `${shown.filter}-${shown.view}`;
  const fadeClass = cn(fading ? "opacity-0 transition-opacity duration-[250ms] ease-out" : "animate-work-in");

  return (
    <div style={{ ["--edge" as string]: "clamp(1.25rem,5vw,4.5rem)" }}>
      {/* Keeps the heading order h1 → h2 → h3 (project titles) */}
      <h2 className="sr-only">Projects</h2>
      {/* Filter row */}
      <div className="flex justify-between px-[calc(var(--edge)*0.96)] pb-[calc(clamp(5rem,21vh,12rem)/2)] max-[540px]:px-[var(--edge)]">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-[0.5em] max-[460px]:text-[0.89em] max-[390px]:text-[0.83em]">
          {filters.map((f) => (
            <FilterButton
              key={f.id}
              active={filter === f.id}
              onClick={() => filter !== f.id && change({ filter: f.id, view })}
              className="px-[2.5em] max-[540px]:px-[1.75em]"
            >
              <span className="relative">
                {f.label}
                {f.count !== undefined ? (
                  <sup className="absolute left-full top-0 ml-[0.25em] w-0 translate-x-[20%] -translate-y-[15%] text-[0.7em] opacity-60">
                    {f.count}
                  </sup>
                ) : null}
              </span>
              {f.count !== undefined ? <span aria-hidden="true" className="inline-block w-[0.9em]" /> : null}
            </FilterButton>
          ))}
        </div>

        {/* View toggle: desktop only, like the reference (tiles are always used below 1024px) */}
        <div role="group" aria-label="Layout" className="hidden gap-[0.5em] lg:flex">
          <FilterButton
            active={view === "list"}
            label="List view"
            onClick={() => view !== "list" && change({ filter, view: "list" })}
            className="w-[4.25em]"
          >
            <svg viewBox="0 0 20 19" className="w-[1.1em]" fill="currentColor" aria-hidden="true">
              <path d="M0 6h20v1H0zM0 0h20v1H0zM0 12h20v1H0zM0 18h20v1H0z" />
            </svg>
          </FilterButton>
          <FilterButton
            active={view === "grid"}
            label="Grid view"
            onClick={() => view !== "grid" && change({ filter, view: "grid" })}
            className="w-[4.25em]"
          >
            <svg viewBox="0 0 20 20" className="w-[1.1em]" fill="none" stroke="currentColor" aria-hidden="true">
              <rect x="0.5" y="0.5" width="7" height="7" />
              <rect x="12.5" y="0.5" width="7" height="7" />
              <rect x="0.5" y="12.5" width="7" height="7" />
              <rect x="12.5" y="12.5" width="7" height="7" />
            </svg>
          </FilterButton>
        </div>
      </div>

      <div key={fadeKey} className={fadeClass}>
        {/* List: desktop only */}
        {shown.view === "list" ? (
          <div className="hidden pb-[calc(clamp(5rem,21vh,12rem)*0.5)] lg:block">
            <ProjectList projects={visible} variant="small" />
          </div>
        ) : null}

        {/* Tiles: chosen view on desktop, always on smaller screens */}
        <div className={cn("px-[var(--edge)]", shown.view === "list" && "lg:hidden")}>
          <ProjectTiles projects={visible} />
        </div>
      </div>
    </div>
  );
}
