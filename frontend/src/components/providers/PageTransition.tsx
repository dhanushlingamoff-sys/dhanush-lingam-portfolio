"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { pageLabel } from "@/content/site";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useSmoothScroll } from "./SmoothScroll";

type TransitionContextValue = { navigate: (href: string) => void };

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition() {
  return useContext(TransitionContext);
}

/**
 * Curtain page transition:
 * click → dark panel slides up with the target page's name → route changes
 * behind it → panel slides away. Skipped for reduced motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const getLenis = useSmoothScroll();

  const panelRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<string | null>(null);
  const fallbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [label, setLabel] = useState("");

  const reveal = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (fallbackRef.current) clearTimeout(fallbackRef.current);
    pendingRef.current = null;

    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);

    gsap
      .timeline({
        onComplete: () => {
          gsap.set(panel, { y: 0, yPercent: 100, visibility: "hidden" });
          ScrollTrigger.refresh();
        },
      })
      .to(panel, { yPercent: -100, duration: 0.7, ease: "power4.inOut", delay: 0.15 })
      .to(panel, { borderBottomLeftRadius: "50% 12vh", borderBottomRightRadius: "50% 12vh", duration: 0.7, ease: "power4.inOut" }, "<");
  }, [getLenis]);

  const navigate = useCallback(
    (href: string) => {
      const panel = panelRef.current;
      const target = href.split("#")[0] || "/";
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!panel || reduce || target === pathname) {
        router.push(href);
        return;
      }
      if (pendingRef.current) return; // already transitioning

      pendingRef.current = target;
      setLabel(pageLabel(target));

      gsap
        .timeline({
          onComplete: () => {
            router.push(href);
            // Safety net: never leave the curtain covering the page.
            fallbackRef.current = setTimeout(reveal, 4000);
          },
        })
        .set(panel, {
          visibility: "visible",
          y: 0,
          yPercent: 100,
          borderTopLeftRadius: "50% 12vh",
          borderTopRightRadius: "50% 12vh",
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        })
        .to(panel, { yPercent: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0, duration: 0.7, ease: "power4.inOut" });
    },
    [pathname, reveal, router],
  );

  // When the new route is in place, slide the curtain away.
  useEffect(() => {
    if (pendingRef.current && pendingRef.current === pathname) reveal();
  }, [pathname, reveal]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={panelRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[110] flex items-center justify-center bg-dark text-white"
      >
        <p className="flex items-center gap-4 text-headline">
          <span className="size-3 rounded-full bg-white" />
          {label}
        </p>
      </div>
    </TransitionContext.Provider>
  );
}
