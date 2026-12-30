"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Globe } from "@/components/about/Globe";
import { afterPreloader, LIFT_DELAY } from "@/lib/preloader";

/**
 * Hero modelled on the reference: portrait, location "hanger" with globe, role, and a huge name
 * marquee that speeds up and flips direction with scrolling.
 *
 * Entrance (as the preloader lifts, or after the page curtain): the portrait rises and settles from a
 * slight zoom, the name rises out of its mask, the side texts fade up.
 * Scroll: the portrait sinks slower than the page and shrinks a little, the texts leave faster, and the
 * whole hero dims as it goes, so the layers separate in depth.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, (context) => {
        // Marquee driven by the GSAP ticker so it can reverse smoothly.
        let x = 0;
        let direction = -1;
        let boost = 0;
        const wrap = gsap.utils.wrap(-50, 0);
        const setX = gsap.quickSetter(trackRef.current, "xPercent");

        const tick = (_t: number, delta: number) => {
          x = wrap(x + direction * (0.0016 + boost) * delta);
          boost *= 0.92;
          setX(x);
        };
        gsap.ticker.add(tick);

        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            direction = self.direction === 1 ? -1 : 1;
            boost = Math.min(Math.abs(self.getVelocity()) / 400000, 0.01);
          },
        });

        // Scroll: one scrubbed timeline across the hero's height.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
          })
          .to("[data-hero-photo]", { yPercent: 18, scale: 0.9, transformOrigin: "50% 100%" }, 0)
          .to("[data-hero-dim]", { opacity: 0.45 }, 0)
          .to("[data-hero-marquee]", { y: "-8vh" }, 0)
          .to("[data-hero-role]", { y: "-12vh", opacity: 0 }, 0)
          .to("[data-hero-hanger]", { y: "-12vh", opacity: 0 }, 0);

        // Entrance: after the preloader, after the page curtain on a client navigation, or right away.
        const firstLoad = !document.documentElement.dataset.revealRoute;
        const cancelIntro = afterPreloader((waited) =>
          context.add(() => {
            const d = waited ? LIFT_DELAY : firstLoad ? 0.15 : 0.85;
            gsap.from("[data-hero-photo-in]", { yPercent: 10, scale: 1.08, duration: 1.8, ease: "expo.out", delay: d - 0.15 });
            gsap.from(trackRef.current, { yPercent: 105, duration: 1.4, ease: "expo.out", delay: d });
            gsap.from("[data-hero-in]", { y: 40, opacity: 0, duration: 1.2, ease: "power4.out", stagger: 0.08, delay: d + 0.1 });
          }),
        );

        return () => {
          cancelIntro();
          gsap.ticker.remove(tick);
          st.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-[115vh] items-center overflow-hidden bg-hero text-white max-[720px]:min-h-[110svh] max-[720px]:items-end max-[720px]:py-[calc(var(--gap)*2)]"
    >
      {/* Cut-out portrait standing on the bottom edge of the first screen */}
      <div data-hero-photo className="absolute inset-x-0 top-0 h-[100svh] will-change-transform">
        <div data-hero-photo-in className="absolute inset-0">
          {site.photo ? (
            <Image
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              width={866}
              height={1480}
              quality={90}
              priority
              sizes="(min-width: 768px) 55vh, 60vw"
              /* Top of the head at 12% of the screen; the photo reaches past the bottom of the section (115vh), so its cut edge never shows while scrolling. */
              className="absolute -bottom-[16%] left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 select-none"
            />
          ) : null}
        </div>
      </div>
      {/* Darkens as the hero scrolls away */}
      <div data-hero-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dark opacity-0" />

      {/* "Hanger": dark tab from the left edge with the globe in its round cut-out */}
      <div data-hero-hanger aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
        <div data-hero-in className="absolute left-0 top-1/2 -translate-y-1/2 max-[720px]:hidden">
          <svg viewBox="0 0 300 120" className="block h-[6em] w-auto fill-dark" fillRule="evenodd">
            <path d="M239.6 0a60 60 0 0 1 0 120H0V0h239.6Zm0 18.8a41.2 41.2 0 1 0 0 82.4 41.2 41.2 0 0 0 0-82.4Z" />
          </svg>
          <p className="absolute top-1/2 -translate-y-1/2 pl-[var(--gap)] pr-[5em] leading-[1.2]">
            <span className="block">Located</span>
            <span className="block">in Coimbatore,</span>
            <span className="block">India</span>
          </p>
          <span className="absolute right-[0.9em] top-[0.9em] flex size-[4.2em] items-center justify-center">
            <Globe className="text-[0.667em]" />
          </span>
        </div>
        {/* Phones: just the globe, bottom right of the first screen */}
        <span className="absolute bottom-0 right-0 hidden size-[6em] -translate-y-[10%] items-center justify-center max-[720px]:flex">
          <Globe />
        </span>
      </div>
      <p className="sr-only">Located in {site.location}</p>

      {/* Role: right side, with an arrow above */}
      <div data-hero-role className="container-site relative z-[1] flex justify-end pb-[15vh] max-[720px]:justify-start max-[720px]:pb-[9svh]">
        <div data-hero-in className="relative">
          <svg
            viewBox="0 0 14 14"
            className="absolute -top-[12.5vh] w-[clamp(1.1em,1.3vw,1.25em)] max-[720px]:-top-[8svh]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M3 1h10v10M13 1 1 13" transform="rotate(90 7 7)" />
          </svg>
          <h1 className="text-lead leading-[1.4]">
            <span className="sr-only">{site.name}, </span>
            <span className="block">Junior Backend</span>
            <span className="block">Developer</span>
          </h1>
        </div>
      </div>

      {/* Name marquee */}
      <div
        data-hero-marquee
        className="absolute inset-x-0 bottom-[15vh] overflow-hidden pb-[calc(var(--gap)*1.25)] max-[720px]:bottom-[33svh]"
        aria-hidden="true"
      >
        <div ref={trackRef} className="flex w-max whitespace-nowrap">
          {[0, 1].map((i) => (
            <span key={i} className="flex items-center text-marquee leading-none">
              {site.name}
              <span className="px-[3vw]">—</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
