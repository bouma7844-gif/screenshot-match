import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { partnerships } from "@/content/audiences";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/partnerships")({
  head: () =>
    pageHead(
      "Partnerships",
      "AVENOR is exploring partnerships with dental clinics, healthcare providers, hospitals and laboratories interested in the future of connected healthcare.",
    ),
  component: PartnershipsPage,
});

function PartnershipsPage() {
  return (
    <>
      <PageHero {...partnerships.hero} />

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.whoHeading.eyebrow}
            title={partnerships.whoHeading.title}
          />
          <div className="mt-8 max-w-3xl">
            <RoadmapNote>{partnerships.whoHeading.note}</RoadmapNote>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {partnerships.who.map((item) => (
              <FeatureCard key={item.title} feature={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.formsHeading.eyebrow}
            title={partnerships.formsHeading.title}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {partnerships.forms.map((item) => (
              <FeatureCard key={item.title} feature={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.process.eyebrow}
            title={partnerships.process.title}
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {partnerships.process.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-6">
                <span className="font-display text-4xl font-extrabold text-gold">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-foreground/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand {...partnerships.cta} />
    </>
  );
}
