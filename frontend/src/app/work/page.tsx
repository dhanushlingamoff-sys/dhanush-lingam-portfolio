import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { WorkBrowser } from "@/components/work/WorkBrowser";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production websites I've built and maintained with PHP, Laravel and MySQL — payment integration, performance optimisation, technical SEO and frontend interaction.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <header className="container-site pb-[clamp(5rem,21vh,12rem)] pt-[calc(clamp(5rem,21vh,12rem)*1.33+4rem)]">
        <h1 className="text-display max-w-[13em]">
          <SplitReveal as="span" className="block" text="Production websites," />
          <SplitReveal as="span" className="block" text="built and kept running" delay={0.05} />
        </h1>
      </header>

      <section className="mx-auto -mt-[calc(clamp(5rem,21vh,12rem)*0.25)] w-full max-w-[110rem]">
        <WorkBrowser projects={projects} />
      </section>
    </>
  );
}
