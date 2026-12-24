import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { connect } from "@/content/ecosystem";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/connect")({
  head: () =>
    pageHead(
      "AVENOR Connect",
      "AVENOR Connect is the planned patient-provider communication and continuity-of-care division of the AVENOR network.",
      "/connect",
    ),
  component: ConnectPage,
});

function ConnectPage() {
  return (
    <>
      <PageHero {...connect.hero} />
      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow="Patient-Provider Connectivity"
            title="A connected part of one wider healthcare network."
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {connect.purpose.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Planned Capabilities"
            title="Supporting communication and continuity."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {connect.capabilities.map((capability) => (
              <FeatureCard key={capability.title} feature={capability} />
            ))}
          </div>
          <div className="mt-8">
            <RoadmapNote>
              AVENOR Connect is planned and not yet available. This corporate website does not
              provide clinical messaging, patient-record exchange or medical advice.
            </RoadmapNote>
          </div>
        </div>
      </section>
      <CtaBand {...connect.cta} />
    </>
  );
}
