"use client";

import { usePathname } from "next/navigation";
import { useCallback, useId, useState, useSyncExternalStore } from "react";
import { allPages, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Magnetic } from "@/components/ui/Magnetic";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { MenuPanel } from "./MenuPanel";

/** Routes whose top area is dark/photographic, so the header text is white. */
function isLightText(pathname: string) {
  return pathname === "/" || pathname === "/contact";
}

// "Has the page scrolled past the header?" as an external store.
const SCROLL_THRESHOLD = 100;
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getScrolledServer = () => false;

export function Header() {
  const pathname = usePathname();
  const light = isLightText(pathname);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  const close = useCallback(() => setOpen(false), []);

  // Close the menu whenever the route changes (state adjusted during render,
  // as React recommends, instead of in an effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const showFab = scrolled || open;

  return (
    <>
      <header className={cn("absolute inset-x-0 top-0 z-40", light ? "text-white" : "text-ink")}>
        {/* Reference nav bar: half-gap padding on the bar plus half-gap inside each link; tighter left edge on phones. */}
        <div className="flex items-center justify-between p-[calc(var(--gap)/2)] max-[540px]:py-[var(--gap)] max-[540px]:pl-[calc(var(--gap)*.33)] max-[540px]:pr-[calc(var(--gap)*.5)]">
          <TransitionLink href="/" className="group flex h-[2.75em] items-center gap-2 px-[calc(var(--gap)/2)] text-base" aria-label={`Code by ${site.shortName} — ${site.name}, home`}>
            <span className="inline-block transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[360deg]">©</span>
            <span className="relative flex overflow-hidden whitespace-nowrap">
              <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-full">
                Code by {site.shortName}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-full"
              >
                {site.name}
              </span>
            </span>
          </TransitionLink>

          <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
            {allPages.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Magnetic key={link.href} strength={0.3}>
                  <TransitionLink
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative flex h-[2.75em] items-center px-[calc(var(--gap)/2)] text-base"
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-current transition-[scale] duration-300",
                        active ? "scale-100" : "scale-0 group-hover:scale-100",
                      )}
                    />
                  </TransitionLink>
                </Magnetic>
              );
            })}
          </nav>

          <button
            type="button"
            className="flex h-[2.75em] min-h-11 items-center px-[calc(var(--gap)/2)] text-base md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Round menu button: pops in once the page is scrolled, stays while the menu is open */}
      <div
        className={cn(
          "fixed right-[clamp(1rem,2.67vw,1.67rem)] top-[clamp(1rem,2.67vw,1.67rem)] z-[100] transition-[scale] duration-[400ms]",
          showFab
            ? "scale-100 ease-[cubic-bezier(0.34,1.5,0.64,1)]"
            : "pointer-events-none scale-0 ease-[cubic-bezier(0.36,0,0.66,0)]",
        )}
      >
        <Magnetic strength={0.5}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            tabIndex={showFab ? 0 : -1}
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "relative isolate flex size-[clamp(4rem,5.5vw,5rem)] items-center justify-center overflow-hidden rounded-full transition-[background-color,box-shadow] duration-250",
              // hover: blue circle rises from below (like the other buttons)
              "before:absolute before:inset-x-[-10%] before:top-full before:-z-10 before:aspect-square before:rounded-full before:bg-accent before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:-translate-y-full",
              open ? "bg-accent shadow-none" : "bg-dark shadow-[inset_0_0_0_1px_rgba(255,255,255,0.225)]",
            )}
          >
            <span aria-hidden="true" className="relative block h-[8%] w-[28%]">
              <span
                className={cn(
                  "absolute left-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-white transition-all duration-300",
                  open ? "top-1/2 -rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-white transition-all duration-300",
                  open ? "top-1/2 rotate-45" : "top-full",
                )}
              />
            </span>
          </button>
        </Magnetic>
      </div>

      <MenuPanel id={menuId} open={open} onClose={close} pathname={pathname} />
    </>
  );
}
