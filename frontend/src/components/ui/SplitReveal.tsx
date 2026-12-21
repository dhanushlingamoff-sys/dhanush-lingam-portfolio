"use client";

import { useRef, type ElementType } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { afterPreloader, LIFT_DELAY } from "@/lib/preloader";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Start delay in seconds. */
  delay?: number;
};

/**
 * Splits text into words and slides each word up from a mask when it
 * scrolls into view. Text is fully visible without JS / with reduced motion.
 */
export function SplitReveal({ text, as: Tag = "p", className, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // On a first load, wait for the preloader to start lifting so the words rise as it uncovers them.
      mm.add(MOTION_OK, (context) =>
        afterPreloader((waited) =>
          context.add(() => {
            gsap.from("[data-word]", {
              yPercent: 110,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.015,
              delay: delay + (waited ? LIFT_DELAY : 0),
              scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
            });
          }),
        ),
      );
      return () => mm.revert();
    },
    { scope: ref },
  );

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
          <span data-word className="inline-block">
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
