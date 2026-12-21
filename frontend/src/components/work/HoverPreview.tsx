"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { ProjectTile } from "./ProjectTile";

export type HoverPreviewHandle = {
  /** Latest cursor position (viewport coordinates). */
  move: (x: number, y: number) => void;
};

type Props = { projects: Project[]; active: number | null; pressed: boolean };

/**
 * The reference's "mouse-pos-list" cursor, rebuilt:
 * - three fixed layers chase the cursor with different lag (lerp per 1/120 s):
 *   square image 1/12, blue circle 1/7, "View" text 1/6 — so the text leads and the image floats behind;
 * - they open/close from their centre (0.4 s, ease-out-back-ish in, ease-in out);
 * - the image strip slides to the hovered project (0.6 s, power2.inOut);
 * - the circle swells while the mouse is pressed.
 * GSAP owns `transform` on the outer wrappers; inner elements use CSS `translate`/`scale`.
 */
export const HoverPreview = forwardRef<HoverPreviewHandle, Props>(function HoverPreview({ projects, active, pressed }, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const target = useRef<{ x: number; y: number } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 541px)", () => {
        const layers = [
          { el: imageRef.current, div: 12, x: 0, y: 0 },
          { el: circleRef.current, div: 7, x: 0, y: 0 },
          { el: textRef.current, div: 6, x: 0, y: 0 },
        ];
        let placed = false;
        const tick = (_time: number, deltaMs: number) => {
          const t = target.current;
          if (!t) return;
          // First position: jump there instead of flying in from the corner.
          if (!placed) {
            layers.forEach((l) => ((l.x = t.x), (l.y = t.y)));
            placed = true;
          }
          const steps = Math.min(deltaMs, 100) / (1000 / 120); // reference runs its lerp at 120 Hz
          for (const l of layers) {
            const k = 1 - Math.pow(1 - 1 / l.div, steps);
            l.x += (t.x - l.x) * k;
            l.y += (t.y - l.y) * k;
            gsap.set(l.el, { x: l.x, y: l.y, force3D: true });
          }
        };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  // Strip slides to the hovered project (kept on the last one while closing).
  useGSAP(
    () => {
      if (active === null || !stripRef.current) return;
      gsap.to(stripRef.current, { yPercent: (-active * 100) / projects.length, duration: 0.6, ease: "power2.inOut" });
    },
    { dependencies: [active, projects.length], scope: rootRef },
  );

  useImperativeHandle(ref, () => ({ move: (x, y) => (target.current = { x, y }) }), []);

  const open = active !== null;
  const ease = open ? "ease-[cubic-bezier(0.34,1,0.64,1)]" : "ease-[cubic-bezier(0.36,0,0.66,0)]";
  const BTN = "clamp(4.15rem,5.5vw,5.55rem)"; // reference measures 105 px at 1920 wide (its em is ~1.11 × our rem)

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none hidden [@media(pointer:fine)_and_(min-width:541px)]:block motion-reduce:!hidden">
      {/* Image */}
      <div ref={imageRef} className="fixed left-0 top-0 z-[25]">
        <div
          className={cn(
            "aspect-[1/0.85] w-[clamp(11.1rem,27.5vw,27.75rem)] -translate-x-1/2 -translate-y-[52%] overflow-hidden transition-[scale] duration-[400ms]",
            open ? "scale-100" : "scale-0",
            ease,
          )}
        >
          <div ref={stripRef}>
            {projects.map((p) => (
              <ProjectTile key={p.slug} project={p} fit="cover" className="relative aspect-[1/0.85] w-full" />
            ))}
          </div>
        </div>
      </div>

      {/* Blue circle */}
      <div ref={circleRef} className="fixed left-0 top-0 z-[26]">
        <div
          className={cn("-translate-x-1/2 -translate-y-[60%] rounded-full bg-accent transition-[scale] duration-[400ms]", ease, open ? (pressed ? "scale-[1.4]" : "scale-100") : "scale-0")}
          style={{ width: BTN, height: BTN }}
        />
      </div>

      {/* "View" text: its own, slightly faster layer */}
      <div ref={textRef} className="fixed left-0 top-0 z-[26]">
        <div
          className={cn("flex -translate-x-1/2 -translate-y-[60%] items-center justify-center text-white transition-[scale] duration-[400ms]", ease, open ? "scale-100" : "scale-0")}
          style={{ width: BTN, height: BTN }}
        >
          View
        </div>
      </div>
    </div>
  );
});
