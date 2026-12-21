"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { afterPreloader, LIFT_DELAY } from "@/lib/preloader";

/**
 * Site-wide scroll reveals, driven by data attributes so pages stay server components:
 *
 *   data-reveal="lines"  paragraphs / lead text: each line slides up out of a mask
 *   data-reveal="item"   rows, cards, list items: fade up; items entering together are staggered
 *   data-reveal="line"   1px dividers: drawn from left to right
 *   data-reveal="image"  image frames: clip-wipe upwards while the first child settles from 1.15× zoom
 *
 * Optional: data-reveal-delay="0.2" (seconds).
 *
 * Elements start hidden only when <html> has `reveal-ready` (added by an inline script when motion is
 * allowed), so there is no flash on load and everything stays visible with reduced motion / no JS.
 * After a page change, entrances wait for the curtain transition to lift. Elements added later
 * (e.g. Work page filters) are picked up by a MutationObserver.
 */
const EASE = "expo.out";

/** Has React hydrated this DOM node yet? (React tags hydrated nodes with an internal fiber key.) */
const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Runs fn once React has hydrated every element in els; gives up waiting after ~3 s.
 * Parts of a page can stream in and hydrate after this provider's effect runs. Touching their DOM
 * before then (inline styles, split text) makes React report a hydration mismatch.
 */
function whenHydrated(els: Element[], fn: () => void, frames = 180) {
  if (frames <= 0 || els.every(isHydrated)) fn();
  else requestAnimationFrame(() => whenHydrated(els, fn, frames - 1));
}
const START = "top 88%";

export function ScrollReveals() {
  const pathname = usePathname();

  // JS is running: the CSS fail-safe (shows everything after a few seconds) is no longer needed.
  useEffect(() => {
    document.documentElement.classList.add("reveal-booted");
  }, []);

  useGSAP(
    () => {
      const firstLoad = !document.documentElement.dataset.revealRoute;
      document.documentElement.dataset.revealRoute = pathname;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (context) => {
        let t0 = performance.now();
        // On a route change the curtain covers the page for ~0.85 s: don't play entrances behind it.
        let entry = firstLoad ? 0.1 : 0.85;
        const wait = (extra = 0) => Math.max(0, entry - (performance.now() - t0) / 1000) + extra;
        const own = (el: Element) => Number((el as HTMLElement).dataset.revealDelay ?? 0);
        const done = new WeakSet<Element>();

        let alive = true;
        // Elements React has already hydrated are set up now; the rest once they hydrate.
        const setup = (all: HTMLElement[]) => {
          const ready = all.filter(isHydrated);
          const later = all.filter((el) => !isHydrated(el));
          if (ready.length) setupNow(ready);
          if (later.length)
            whenHydrated(later, () => {
              if (!alive) return;
              context.add(() => setupNow(later));
              ScrollTrigger.refresh();
            });
        };

        const setupNow = (all: HTMLElement[]) => {
          // Only visible, not-yet-handled elements (Next keeps visited pages mounted but hidden).
          // (Also skips screen-reader-only content, which is ~1px wide: hiding it would hide it from assistive tech.)
          const fresh = all.filter((el) => !done.has(el) && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 2);
          fresh.forEach((el) => done.add(el));
          const of = (type: string) => fresh.filter((el) => el.dataset.reveal === type);

          // Lines: split into masked lines when they reach the viewport (re-split on resize via autoSplit).
          // Splitting rewrites the element's DOM, so it must not happen before React has hydrated it
          // (streamed parts of a page can hydrate after this effect runs): see whenHydrated below.
          for (const el of of("lines")) {
            ScrollTrigger.create({
              trigger: el,
              start: START,
              once: true,
              onEnter: () =>
                whenHydrated([el], () =>
                  context.add(() => {
                    let first = true;
                    SplitText.create(el, {
                      type: "lines",
                      mask: "lines",
                      linesClass: "reveal-line",
                      autoSplit: true,
                      onSplit: (self) => {
                        if (!first) return; // a later re-split (resize) just leaves the new lines in place
                        first = false;
                        gsap.set(el, { visibility: "visible" });
                        return gsap.from(self.lines, {
                          yPercent: 105,
                          duration: 1.2,
                          ease: EASE,
                          stagger: 0.08,
                          delay: wait(own(el)),
                        });
                      },
                    });
                  }),
                ),
            });
          }

          // Items: batched so neighbours entering together cascade.
          const items = of("item");
          if (items.length) {
            gsap.set(items, { autoAlpha: 0, y: 48 });
            ScrollTrigger.batch(items, {
              start: START,
              once: true,
              onEnter: (batch) =>
                gsap.to(batch, {
                  autoAlpha: 1,
                  y: 0,
                  duration: 1.1,
                  ease: EASE,
                  stagger: 0.09,
                  delay: wait(own(batch[0])),
                  // Hand back to CSS (hover opacity etc.) and mark as done so the CSS gate no longer hides it.
                  onComplete: () => {
                    batch.forEach((el) => ((el as HTMLElement).dataset.revealed = ""));
                    gsap.set(batch, { clearProps: "opacity,visibility,transform" });
                  },
                }),
            });
          }

          // Divider lines.
          for (const el of of("line")) {
            gsap.set(el, { visibility: "visible", scaleX: 0, transformOrigin: "0% 50%" });
            ScrollTrigger.create({
              trigger: el,
              start: START,
              once: true,
              onEnter: () => gsap.to(el, { scaleX: 1, duration: 1.4, ease: EASE, delay: wait(own(el)) }),
            });
          }

          // Image frames.
          for (const el of of("image")) {
            const inner = el.firstElementChild as HTMLElement | null;
            gsap.set(el, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" });
            if (inner) gsap.set(inner, { scale: 1.15 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 92%",
              once: true,
              onEnter: () => {
                const d = wait(own(el));
                gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay: d, clearProps: "clipPath" });
                if (inner) gsap.to(inner, { scale: 1, duration: 1.8, ease: EASE, delay: d, clearProps: "scale" });
              },
            });
          }
        };

        // On a first load, start once the preloader lifts (elements stay hidden by CSS until then).
        const cancelStart = afterPreloader((waited) => {
          if (!alive) return;
          if (waited) {
            t0 = performance.now();
            entry = LIFT_DELAY;
          }
          context.add(() => setup(gsap.utils.toArray<HTMLElement>("[data-reveal]")));
          ScrollTrigger.refresh();
        });

        // Content swapped in later (filters, view toggles): reveal it too.
        const observer = new MutationObserver((records) => {
          const added: HTMLElement[] = [];
          for (const r of records)
            r.addedNodes.forEach((n) => {
              if (!(n instanceof HTMLElement)) return;
              if (n.matches("[data-reveal]")) added.push(n);
              added.push(...n.querySelectorAll<HTMLElement>("[data-reveal]"));
            });
          if (added.length) context.add(() => setup(added));
        });
        observer.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });
        return () => {
          alive = false;
          cancelStart();
          observer.disconnect();
        };
      });

      return () => mm.revert();
    },
    { dependencies: [pathname] },
  );

  return null;
}
