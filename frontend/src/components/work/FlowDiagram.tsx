import type { Flow } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Horizontal centre of a lane, as a percentage of the diagram width. */
const centre = (lane: number, lanes: number) => ((lane + 0.5) / lanes) * 100;

function Arrowhead({ pointsLeft }: { pointsLeft: boolean }) {
  return (
    <svg
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={cn("absolute top-1/2 size-[0.7em] -translate-y-1/2 fill-current", pointsLeft ? "-left-[1px]" : "-right-[1px] rotate-180")}
    >
      <path d="M0 5 10 0v10z" />
    </svg>
  );
}

/**
 * Sequence diagram on a dark panel (lanes as columns, steps as arrows) for md and up;
 * a numbered list below lg. The real content is in the list markup for screen readers.
 */
export function FlowDiagram({ flow }: { flow: Flow }) {
  const n = flow.lanes.length;
  const laneName = (i: number) => flow.lanes[i]?.label ?? "";

  return (
    <figure className="bg-dark px-[var(--pad)] py-[clamp(3rem,8vw,6rem)] text-white">
      <figcaption className="flex flex-wrap items-end justify-between gap-[1em] pb-[clamp(2rem,5vw,4rem)]">
        <h2 data-reveal="lines" className="text-headline max-w-[12em]">{flow.title}</h2>
        {flow.note ? <p data-reveal="item" data-reveal-delay="0.15" className="max-w-[24em] leading-[1.66] text-muted-dark">{flow.note}</p> : null}
      </figcaption>

      {/* Large screens: sequence diagram */}
      <div className="relative hidden lg:block" aria-hidden="true">
        {/* Lifelines */}
        {flow.lanes.map((lane, i) => (
          <span
            key={lane.label}
            className={cn(
              "absolute bottom-0 top-[3.5em] w-px -translate-x-1/2",
              lane.mine ? "bg-accent/60" : "bg-white/15",
            )}
            style={{ left: `${centre(i, n)}%` }}
          />
        ))}

        {/* Lane headers */}
        <div className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {flow.lanes.map((lane) => (
            <div key={lane.label} data-reveal="item" className="flex flex-col items-center text-center">
              <span
                className={cn(
                  "rounded-full px-[1.2em] py-[0.7em] leading-none",
                  lane.mine ? "bg-accent text-white" : "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]",
                )}
              >
                {lane.label}
              </span>
              <span className="pt-[0.6em] text-[0.8em] text-muted-dark">{lane.sub ?? "\u00a0"}</span>
            </div>
          ))}
        </div>

        {/* Steps */}
        <ol className="relative pt-[1.5em]">
          {flow.steps.map((step, i) => {
            const self = step.from === step.to;
            const left = centre(Math.min(step.from, step.to), n);
            const width = (Math.abs(step.to - step.from) / n) * 100;
            const mine = flow.lanes[step.from]?.mine || flow.lanes[step.to]?.mine;
            return (
              <li key={`${i}-${step.label}`} data-reveal="item" className="relative h-[4.25em]">
                {self ? (
                  <span
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-accent px-[1em] py-[0.55em] text-[0.875em] leading-none"
                    style={{ left: `${centre(step.from, n)}%` }}
                  >
                    {step.label} ✓
                  </span>
                ) : (
                  <span
                    className={cn("absolute top-[62%] h-px", mine ? "bg-white/70 text-white/70" : "bg-white/35 text-white/35")}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    <Arrowhead pointsLeft={step.to < step.from} />
                    <span className="absolute bottom-[0.55em] left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.875em] text-white">
                      <span className="mr-[0.5em] text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
                      {step.label}
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Smaller screens + screen readers: the same steps as a list */}
      <ol className="border-b border-white/15 lg:sr-only">
        {flow.steps.map((step, i) => (
          <li key={`${i}-${step.label}`} data-reveal="item" className="flex gap-[1em] border-t border-white/15 py-[1.1em]">
            <span className="pt-[0.2em] text-[0.75rem] text-muted-dark">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block">{step.label}</span>
              <span className="block pt-[0.25em] text-[0.875em] text-muted-dark">
                {step.from === step.to ? laneName(step.from) : `${laneName(step.from)} → ${laneName(step.to)}`}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
