"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { PRELOADER_LIFT } from "@/lib/preloader";
import { useSmoothScroll } from "./SmoothScroll";

/** Greetings, starting with English and Tamil (home), then around the world. */
const WORDS = ["Hello", "வணக்கம்", "नमस्ते", "Bonjour", "Hola", "Ciao", "Olá", "こんにちは", "Hallo"];
/** Language tags for the non-Latin greetings (helps the browser pick the right font). */
const LANGS: Record<string, string> = { வணக்கம்: "ta", नमस्ते: "hi", こんにちは: "ja" };

/**
 * First-load preloader: greetings flick past on a dark panel, then the panel slides up with a curved
 * bottom edge (the same motion as the page-change curtain).
 *
 * It only shows when <html> has `preloading`, added by the inline script in the root layout. So there
 * is no preloader with reduced motion or without JavaScript. The full greeting plays once per browser
 * session; later reloads get a short version.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const getLenis = useSmoothScroll();

  useGSAP(
    () => {
      const root = document.documentElement;
      const panel = ref.current;
      if (!panel || !root.classList.contains("preloading")) return;

      const lift = () => {
        root.dataset.preloader = "lifted";
        window.dispatchEvent(new Event(PRELOADER_LIFT));
      };
      const finish = () => {
        root.classList.remove("preloading");
        getLenis()?.start();
        ScrollTrigger.refresh();
      };

      // If scripts arrived very late (the CSS fail-safe has already hidden the panel), don't replay it.
      if (performance.now() > 5000) {
        lift();
        finish();
        return;
      }

      const short = "preloaderShort" in root.dataset;
      const words = gsap.utils.toArray<HTMLElement>("[data-pl-word]", panel);
      const text = panel.querySelector("[data-pl-text]");
      // The other greetings start out of layout (display: none) so the first paint only needs "Hello";
      // bring them in now, still hidden, so their fonts (Tamil, Hindi, Japanese) load before their turn.
      gsap.set(words.slice(1), { display: "flex", autoAlpha: 0 });
      const tl = gsap.timeline({ onComplete: finish });

      tl.from(text, { autoAlpha: 0, y: 14, duration: 0.5, ease: "power2.out" }, 0.15);

      let at = short ? 0.75 : 0.95;
      if (!short) {
        for (let i = 1; i < words.length; i++) {
          tl.set(words[i - 1], { autoAlpha: 0 }, at).set(words[i], { autoAlpha: 1 }, at);
          at += 0.13;
        }
        at += 0.22; // hold the last word a moment
      }

      tl.call(lift, [], at)
        .to(text, { y: "-8vh", autoAlpha: 0, duration: 0.6, ease: "power3.in" }, at)
        .to(panel, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, at)
        .fromTo(
          panel,
          { borderBottomLeftRadius: "50% 0vh", borderBottomRightRadius: "50% 0vh" },
          { borderBottomLeftRadius: "50% 14vh", borderBottomRightRadius: "50% 14vh", duration: 0.9, ease: "power4.inOut" },
          at,
        );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[120] items-center justify-center bg-dark text-white"
    >
      <p data-pl-text className="grid text-headline">
        {WORDS.map((word, i) => (
          <span
            key={word}
            data-pl-word
            lang={LANGS[word]}
            className={`items-center justify-center gap-[0.35em] [grid-area:1/1] ${i === 0 ? "flex" : "hidden"}`}
          >
            <span className="size-[0.22em] shrink-0 rounded-full bg-white" />
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}
