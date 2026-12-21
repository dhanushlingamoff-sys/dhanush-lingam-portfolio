import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Magnetic } from "./Magnetic";
import { TransitionLink } from "./TransitionLink";

/**
 * Shared hover effect: an accent circle rises from below to fill the button.
 * Pure CSS, so it respects reduced motion via globals.css.
 */
const fill =
  "relative isolate overflow-hidden before:absolute before:inset-x-[-10%] before:top-full before:-z-10 before:aspect-square before:rounded-full before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:text-white focus-visible:text-white transition-colors duration-300";
/** How far the circle rises: a full circle for round buttons, part-way for wide pills. */
const riseRound = "hover:before:-translate-y-full focus-visible:before:-translate-y-full";
const risePill = "hover:before:-translate-y-[60%] focus-visible:before:-translate-y-[60%]";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  download?: boolean;
};

function AnyLink({ href, external, download, className, children }: LinkProps) {
  if (external || download || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <TransitionLink href={href} className={className}>
      {children}
    </TransitionLink>
  );
}

/** Large round button (About me, Get in touch, Live site…). */
export function RoundButton({
  tone = "dark",
  size = "lg",
  ...props
}: LinkProps & { tone?: "dark" | "accent"; size?: "md" | "lg" }) {
  return (
    <Magnetic>
      <AnyLink
        {...props}
        className={cn(
          fill,
          riseRound,
          "flex items-center justify-center rounded-full text-center text-base text-white",
          size === "lg" ? "size-[clamp(9rem,12vw,11rem)]" : "size-[clamp(7rem,9vw,8.5rem)]",
          tone === "dark" ? "bg-dark before:bg-accent" : "bg-accent before:bg-accent-hover",
          props.className,
        )}
      >
        <span className="px-4">{props.children}</span>
      </AnyLink>
    </Magnetic>
  );
}

/** Outlined pill button (More work, email, phone…). */
export function PillButton({ onDark = false, ...props }: LinkProps & { onDark?: boolean }) {
  return (
    <Magnetic strength={0.2}>
      <AnyLink
        {...props}
        className={cn(
          fill,
          risePill,
          "inline-flex min-h-14 items-center gap-2 rounded-full border px-8 text-base before:bg-accent",
          onDark ? "border-line-dark text-white" : "border-line text-ink",
          props.className,
        )}
      >
        {props.children}
      </AnyLink>
    </Magnetic>
  );
}
