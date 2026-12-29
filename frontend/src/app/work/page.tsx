import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { WorkBrowser } from "@/components/work/WorkBrowser";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production web applications I've built and maintained with PHP, Laravel, Node.js, MySQL and PostgreSQL — REST APIs, payment gateways, integrations and deployments.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <header className="mx-auto w-full max-w-[100rem] px-[var(--pad-md)] pb-[var(--section)] pt-[calc(var(--section)*1.33+4rem)]">
        <h1 className="text-display max-w-[13em]">
          <SplitReveal as="span" className="block" text="Production websites," />
          <SplitReveal as="span" className="block" text="built and kept running" delay={0.05} />
        </h1>
      </header>

      <section className="mx-auto -mt-[calc(var(--section)*0.25)] w-full max-w-[100rem]">
        <WorkBrowser projects={projects} />
      </section>
    </>
  );
}
