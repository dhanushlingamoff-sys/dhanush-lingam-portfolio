import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { FooterBar } from "@/components/layout/Footer";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitReveal } from "@/components/ui/SplitReveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Dhanush Lingam about backend or full-stack web development roles and projects.",
  alternates: { canonical: "/contact" },
};

const SECTION = "var(--section)";
const MEDIUM = "mx-auto w-full max-w-[100rem] px-[var(--pad-md)]";

function Avatar({ className, sizes }: { className: string; sizes: string }) {
  return (
    <span aria-hidden="true" className={`relative shrink-0 overflow-hidden rounded-full bg-hero ${className}`}>
      {site.photo ? <Image src={site.photo} alt="" fill sizes={sizes} className="object-cover object-top" /> : null}
    </span>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 1h10v10M13 1 1 13" transform="rotate(90 7 7)" />
    </svg>
  );
}

function DetailLink({
  href,
  children,
  external,
  download,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <li className="flex min-h-[2em] items-center">
      <Magnetic strength={0.2} className="inline-block max-w-full">
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          {...(download ? { download: "Dhanush-Lingam-Resume.pdf" } : {})}
          className="relative block [overflow-wrap:break-word] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-[scale] after:duration-500 after:ease-[var(--ease-out-expo)] hover:after:origin-left hover:after:scale-x-100"
        >
          {children}
        </a>
      </Magnetic>
    </li>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-dark text-white">
      <div className={MEDIUM} style={{ paddingTop: `calc(${SECTION} * 1.33 + 4rem)`, paddingBottom: `calc(${SECTION} / 3)` }}>
        {/* Row 1: heading + portrait */}
        <div className="flex flex-wrap">
          <div className="w-full md:w-[73%] md:pr-[calc(var(--pad)/2)]">
            <h1 className="text-display">
              <span className="block">
                <Avatar className="mr-[0.125em] inline-flex size-[0.95em] translate-y-[0.1em] align-baseline md:hidden" sizes="80px" />
                <SplitReveal as="span" text="Let's start a" />
              </span>
              <SplitReveal as="span" className="block" text="conversation" delay={0.05} />
            </h1>
          </div>
          <div
            data-reveal="item"
            data-reveal-delay="0.25"
            className="relative w-full max-md:h-[calc(var(--section)*.75)] md:w-[27%] md:pl-[calc(var(--pad)/2)]"
            style={{ paddingTop: "calc(clamp(3.25rem,7vw,8rem) * .875 * 1.175)" }}
          >
            <Avatar className="hidden size-[clamp(4.5rem,7vw,8rem)] md:block" sizes="128px" />
            <Arrow className="absolute w-[0.9em] max-md:-top-[4em] max-md:right-[0.5em] max-md:-scale-x-100 md:bottom-[calc(var(--section)*-.5)] md:-translate-y-1/2" />
          </div>
        </div>

        {/* Row 2: form + details */}
        <div className="flex flex-wrap md:pt-[var(--section)]">
          <div className="w-full max-md:order-2 max-md:pt-[calc(var(--section)*.25)] md:w-[73%] md:pr-[calc(var(--pad)/2)]">
            <ContactForm />
          </div>

          <aside className="w-full max-md:order-1 md:w-[27%] md:pl-[calc(var(--pad)/2)]">
            <h2 data-reveal="item" className="pb-3 text-label text-white/50">Contact details</h2>
            <ul data-reveal="item" className="pb-[2.5em]">
              <DetailLink href={`mailto:${site.email}`}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</DetailLink>
              {site.phone ? <DetailLink href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</DetailLink> : null}
              {site.resume ? (
                <DetailLink href={site.resume} download>
                  Download resume ↓
                </DetailLink>
              ) : null}
            </ul>

            <h2 data-reveal="item" className="pb-3 text-label text-white/50">Details</h2>
            <ul data-reveal="item" className="pb-[2.5em]">
              <li className="py-[0.25em] leading-[1.5]">{site.name}</li>
              <li className="py-[0.25em] leading-[1.5]">{site.role}</li>
              <li className="py-[0.25em] leading-[1.5]">Location: {site.location}</li>
            </ul>

            <h2 data-reveal="item" className="pb-3 text-label text-white/50 max-md:hidden">Socials</h2>
            <ul data-reveal="item" className="pb-[2.5em] max-md:hidden">
              {site.socials.map((s) => (
                <DetailLink key={s.label} href={s.href} external>
                  {s.label}
                </DetailLink>
              ))}
            </ul>
          </aside>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[100rem]">
        <FooterBar tight />
      </div>
    </div>
  );
}
