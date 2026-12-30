"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Tall portrait panel; the photo drifts slower than the page (parallax). */
export function AboutImage() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-about-photo]",
          { yPercent: 6 }, // rises into place, so it never lifts off the bottom edge
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative aspect-[1/1.15] overflow-hidden bg-hero max-[840px]:aspect-[1/1.1] max-[540px]:aspect-[1/1.25]">
      {site.aboutPhoto ? (
        /* The whole photo, uncropped, standing on the panel's bottom edge. Same figure size as the earlier, taller photo. */
        <div data-about-photo className="absolute inset-x-0 bottom-0 top-[16%]">
          <Image
            src={site.aboutPhoto}
            alt={`Portrait of ${site.name}`}
            fill
            quality={90}
            sizes="(min-width: 841px) 60vw, 90vw"
            className="object-contain object-bottom"
          />
        </div>
      ) : null}
    </div>
  );
}
