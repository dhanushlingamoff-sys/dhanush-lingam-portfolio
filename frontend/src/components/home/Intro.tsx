import { RoundButton } from "@/components/ui/Buttons";
import { SplitReveal } from "@/components/ui/SplitReveal";

const SECTION = "clamp(5rem,21vh,12rem)";
const GAP = "clamp(1.5rem,4vw,2.5rem)";

/** Home intro, reference layout: big statement (70%), small text (30%) with "About me" hanging below. */
export function Intro() {
  return (
    <section
      className="mx-auto w-full max-w-[110rem] px-[clamp(1.25rem,5vw,4.5rem)] max-[720px]:!pb-[clamp(5rem,21vh,12rem)] lg:px-[clamp(2.5rem,10vw,9rem)]"
      style={{ paddingTop: SECTION, paddingBottom: `calc(${SECTION} * .66)` }}
    >
      <div className="flex flex-wrap">
        <div className="w-full min-[721px]:w-[70%] min-[721px]:pr-[var(--gap)]" style={{ ["--gap" as string]: GAP }}>
          <SplitReveal
            as="h2"
            className="text-lead"
            text="Building reliable backends and fast, well-tuned websites for real businesses. Over the past year I've shipped production work — from payment flows to Core Web Vitals."
          />
        </div>
        <div
          className="relative w-full max-[720px]:flex max-[720px]:flex-col max-[720px]:items-end max-[720px]:pt-[calc(clamp(5rem,21vh,12rem)/2)] min-[721px]:w-[30%] min-[721px]:pl-[var(--gap)]"
          style={{ ["--gap" as string]: GAP }}
        >
          <SplitReveal
            className="max-w-[14em] leading-[1.66] max-[720px]:mb-[calc(clamp(5rem,21vh,12rem)*.66)] max-[720px]:w-full max-[720px]:max-w-full min-[721px]:mb-[6em] min-[721px]:pt-[0.5em]"
            delay={0.1}
            text="PHP and Laravel are my day-to-day tools. Node.js, Express and PostgreSQL are where I'm growing next."
          />
          <div className="absolute max-[720px]:bottom-0 max-[720px]:right-0 max-[720px]:-translate-x-[20%] max-[720px]:translate-y-1/2 min-[721px]:top-[80%]">
            <RoundButton href="/about">About me</RoundButton>
          </div>
        </div>
      </div>
    </section>
  );
}
