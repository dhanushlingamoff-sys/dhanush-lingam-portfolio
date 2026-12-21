"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type GetLenis = () => Lenis | null;

const LenisContext = createContext<GetLenis>(() => null);

/**
 * Returns a getter for the Lenis instance. Call it when you need it
 * (it returns null on reduced-motion setups, where native scrolling is used).
 */
export function useSmoothScroll() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis
 * stay in sync. Disabled entirely when the user prefers reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [getLenis] = useState<GetLenis>(() => () => lenisRef.current);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.1, autoRaf: false });
    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;
    // Hold still while the preloader covers the page (it calls start() when it lifts).
    if (document.documentElement.classList.contains("preloading")) instance.stop();

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={getLenis}>{children}</LenisContext.Provider>;
}
