import { Magnetic } from "@/components/ui/Magnetic";

/**
 * A skill pill in the site's button language:
 * - the row hover lifts the chips one after another (a small wave, delayed by `index`);
 * - hovering a chip pulls it towards the cursor and a dark circle rises behind the label.
 * GSAP (Magnetic) moves the outer wrapper; Tailwind translates only the inner spans.
 */
export function SkillChip({ label, index }: { label: string; index: number }) {
  return (
    <li>
      <Magnetic strength={0.25}>
        <span
          className="block transition-[translate] duration-500 ease-[var(--ease-out-expo)] group-hover/row:-translate-y-[0.25em] motion-reduce:transition-none motion-reduce:group-hover/row:translate-y-0"
          style={{ transitionDelay: `${index * 40}ms` }}
        >
          <span className="group/chip relative isolate block cursor-default overflow-hidden rounded-full px-[1.2em] py-[0.6em] leading-none shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors duration-300 hover:text-white">
            <span
              aria-hidden="true"
              className="absolute -left-1/4 -top-1/2 -z-10 h-[200%] w-[150%] translate-y-full rounded-[50%] bg-dark transition-[translate] duration-500 ease-[var(--ease-out-expo)] group-hover/chip:translate-y-0"
            />
            {label}
          </span>
        </span>
      </Magnetic>
    </li>
  );
}
