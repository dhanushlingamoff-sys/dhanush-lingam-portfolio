import { cn } from "@/lib/cn";

/** Animated wire-frame globe (white lines), sized by its own font-size. */
export function Globe({ className }: { className?: string }) {
  const center = "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2";
  return (
    <span aria-hidden="true" className={cn("relative block size-[3em] overflow-hidden rounded-full", className)}>
      <span
        className={cn(
          center,
          "animate-globe-tilt block size-full overflow-hidden rounded-full shadow-[inset_0_0_0_0.125em_#fff]",
        )}
      >
        {[-1.8, -0.9, 0].map((delay) => (
          <span
            key={delay}
            className={cn(center, "animate-globe-meridian block size-full rounded-full text-[0.75em]")}
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
        <span className={cn(center, "block h-[55%] w-[150%] rounded-[50%] text-[0.75em] shadow-[inset_0_0_0_0.15em_#fff]")} />
        <span className={cn(center, "block h-[0.15em] w-[150%] bg-white text-[0.75em]")} />
      </span>
    </span>
  );
}

/** Three dots that fade in one after another ("…"). */
export function AnimatedDots() {
  return (
    <span aria-hidden="true">
      <span className="animate-dot-1">.</span>
      <span className="animate-dot-2">.</span>
      <span className="animate-dot-3">.</span>
    </span>
  );
}
