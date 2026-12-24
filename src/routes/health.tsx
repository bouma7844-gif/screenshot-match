import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  CheckList,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { health } from "@/content/ecosystem";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/health")({
  head: () =>
    pageHead(
      "AVENOR Health",
      "AVENOR Health is the long-term vision for extending the connected healthcare network into additional specialties and disciplines.",
      "/health",
    ),
  component: HealthPage,
});

function HealthPage() {
  return (
    <>
      <PageHero {...health.hero} />
      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow="Long-Term Vision"
            title="An ecosystem designed to grow with healthcare."
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {health.purpose.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-surface">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow="Responsible Expansion"
            title="Built through collaboration with the people delivering care."
            className="lg:col-span-5"
          />
          <CheckList items={health.principles} className="lg:col-span-7" />
          <div className="lg:col-span-12">
            <RoadmapNote>
              AVENOR Health is a planned long-term expansion. No multidisciplinary services are
              currently offered through this website.
            </RoadmapNote>
          </div>
        </div>
      </section>
      <CtaBand {...health.cta} />
    </>
  );
}
