import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
  StatusBadge,
} from "@/components/site/blocks";
import { research } from "@/content/research";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/research")({
  head: () =>
    pageHead(
      "Research & Innovation",
      "Explore AVENOR's proposed research and innovation direction across life sciences, biotechnology, medical technology and diagnostics.",
      "/research",
    ),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <>
      <PageHero {...research.hero} />

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow={research.introduction.eyebrow}
            title={research.introduction.title}
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {research.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Proposed Areas of Focus"
            title="Scientific and technology capabilities, developed responsibly."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {research.areas.map((area) => (
              <div key={area.id} id={area.id} className="scroll-mt-28">
                <FeatureCard feature={area} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-background">
        <div className="container-x py-20 lg:py-28">
          <div className="rounded-lg border border-border bg-card p-7 shadow-card sm:p-10 lg:p-14">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                  Proposed Flagship Research Concept
                </p>
                <h2 className="mt-4 max-w-4xl text-2xl font-bold leading-tight sm:text-3xl">
                  {research.project.title}
                </h2>
              </div>
              <StatusBadge status={research.project.status} />
            </div>
            <p className="mt-6 max-w-4xl text-lg leading-relaxed text-foreground/75">
              {research.project.summary}
            </p>
            <div className="mt-9 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold">Proposed response triggers</h3>
                <CheckList items={research.project.triggers} className="mt-4" compact />
                <p className="mt-6 leading-relaxed text-foreground/75">
                  {research.project.objective}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold">Relevant disciplines</h3>
                <CheckList items={research.project.disciplines} className="mt-4" compact />
              </div>
            </div>
            <div className="mt-9">
              <RoadmapNote>
                This is a research concept under development, not an established or clinically
                validated product. No prototype, efficacy, safety or clinical results are claimed.
                Any future research would require suitable scientific collaborators and all
                applicable institutional, ethics, regulatory and biosafety approvals.
              </RoadmapNote>
            </div>
          </div>
        </div>
      </section>

      <section
        id={research.portfolio.id}
        className="scroll-mt-24 border-y border-border bg-surface"
      >
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-start lg:py-28">
          <SectionHeading
            eyebrow="Innovation Portfolio"
            title={research.portfolio.title}
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <CheckList items={research.portfolio.points} />
            <p className="mt-7 text-sm leading-relaxed text-foreground/70">
              {research.portfolio.note}
            </p>
          </div>
        </div>
      </section>

      <CtaBand {...research.cta} />
    </>
  );
}
