"use client";

import { useEffect, useRef } from "react";
import { allPages, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { TransitionLink } from "@/components/ui/TransitionLink";

type Props = { id: string; open: boolean; onClose: () => void; pathname: string };

/** Shared easing of the menu (same curve as the reference). */
const EASE = "ease-[cubic-bezier(.7,0,.2,1)]";

/**
 * Side navigation:
 * - dark panel slides in from the right with a curved left edge that flattens
 * - links slide in with a small stagger, dot marks the current page / hover
 * - gradient backdrop dims the page; click it or press Escape to close
 */
export function MenuPanel({ id, open, onClose, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const getLenis = useSmoothScroll();

  // Lock page scroll, move focus into the menu, close on Escape.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    if (lenis) lenis.stop();
    else document.documentElement.style.overflow = "hidden";
    const focusTimer = setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }),
      300,
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      if (lenis) lenis.start();
      else document.documentElement.style.overflow = "";
    };
  }, [open, onClose, getLenis]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-[90] bg-[#0b0c0e] transition-opacity duration-[800ms] sm:bg-[linear-gradient(to_right,rgba(0,0,0,.3)_40%,rgba(0,0,0,1)_80%)]",
          EASE,
          open ? "pointer-events-auto opacity-100 sm:opacity-35" : "pointer-events-none opacity-0",
        )}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        data-lenis-prevent
        className={cn(
          "fixed right-0 top-0 z-[95] h-[100dvh] w-full bg-dark text-white transition-[translate,visibility] duration-[800ms] sm:w-auto",
          EASE,
          open ? "visible translate-x-0" : "invisible translate-x-[calc(100%+20vw)] sm:translate-x-[calc(100%+12vw)]",
        )}
      >
        {/* Curved left edge: an ellipse that shrinks to nothing as the panel arrives */}
        <div aria-hidden="true" className="absolute left-px top-0 h-full -translate-x-full">
          <div className={cn("relative h-full transition-[width] duration-[850ms]", EASE, open ? "w-0" : "w-[20vw] sm:w-[6vw]")}>
            <div className="absolute top-1/2 block h-[150%] w-[775%] -translate-x-[6.5%] -translate-y-1/2 rounded-[50%] bg-dark" />
          </div>
        </div>

        <div
          className={cn(
            "relative flex h-full flex-col justify-between overflow-y-auto px-[clamp(1.25rem,5vw,4.5rem)] pb-[calc(clamp(1.5rem,4vw,2.5rem)*1.25)] pt-[15vh] sm:pb-[10vh] transition-[translate] duration-[600ms] sm:min-w-[32rem] sm:px-[7.5vw]",
            EASE,
            open ? "translate-x-0 delay-100 sm:delay-0" : "translate-x-[20vw] sm:translate-x-0",
          )}
        >
          <div>
            <p className="mb-[3em] text-label text-white/50">Navigation</p>
            <div className="h-px w-full bg-white/20" />
            <ul className="group/list -ml-[calc(clamp(1.5rem,4vw,2.5rem)/2)] flex flex-col items-start py-[3vh] max-sm:w-[calc(100%+clamp(1.5rem,4vw,2.5rem)/2)] sm:pb-0 sm:pt-[5vh]">
              {allPages.map((page, i) => {
                const active = page.href === "/" ? pathname === "/" : pathname.startsWith(page.href);
                return (
                  <li
                    key={page.href}
                    className={cn(
                      "transition-[translate] duration-[800ms] max-sm:w-full",
                      EASE,
                      open ? "translate-x-0" : "translate-x-[15vw]",
                    )}
                    style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
                  >
                    <Magnetic strength={0.24}>
                      <TransitionLink
                        href={page.href}
                        aria-current={active ? "page" : undefined}
                        onClick={onClose}
                        className="group/link relative block px-[calc(clamp(1.5rem,4vw,2.5rem)/2)] text-menu leading-[1.4] [@media(max-height:680px)]:text-[3em] [@media(max-height:680px)]:leading-[1.25]"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-1/2 size-[calc(clamp(16px,1.2vw,19px)/1.5)] -translate-y-1/2 rounded-full bg-white transition-[scale] duration-300 max-sm:right-[0.4em] sm:-left-[calc(clamp(1.5rem,4vw,2.5rem)/4)] sm:size-[calc(clamp(16px,1.2vw,19px)/1.65)]",
                            // Hovering the list hides the current-page dot; only the hovered link shows one.
                            active ? "scale-100 group-hover/list:scale-0" : "scale-0",
                            "group-hover/link:!scale-100 group-focus-visible/link:!scale-100",
                          )}
                        />
                        {page.label}
                      </TransitionLink>
                    </Magnetic>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-12 sm:-ml-[calc(clamp(1.5rem,4vw,2.5rem)/4)]">
            <span className="mb-[calc(clamp(5rem,21vh,12rem)/3)] block h-px w-full bg-white/20 sm:hidden" />
            <p className="mb-[1em] text-label text-white/50 sm:pl-[calc(clamp(1.5rem,4vw,2.5rem)/3)]">Socials</p>
            <ul className="group/socials flex flex-wrap max-sm:-ml-[calc(clamp(1.5rem,4vw,2.5rem)/3)]">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <Magnetic strength={0.2}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group/social relative mx-[calc(clamp(1.5rem,4vw,2.5rem)/3)] flex h-[2.25em] items-center">
                      {s.label}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[0.5em] left-1/2 size-[calc(clamp(16px,1.2vw,19px)/2.75)] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-[scale] duration-300 group-hover/social:scale-100"
                      />
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
