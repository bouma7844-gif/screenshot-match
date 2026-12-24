import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  CtaLink,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { EcosystemArchitecture } from "@/components/site/NetworkDiagrams";
import { divisions, infrastructure } from "@/content/ecosystem";
import { network } from "@/content/network";
import { partnerSection } from "@/content/home";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/network")({
  head: () =>
    pageHead(
      "Our Network",
      "Explore AVENOR's five planned healthcare divisions and the shared network infrastructure designed to connect them.",
      "/network",
    ),
  component: NetworkPage,
});

function NetworkPage() {
  return (
    <>
      <PageHero {...network.hero} />

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow={network.overview.eyebrow}
            title={network.overview.title}
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {network.overview.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Five Interconnected Divisions"
            title="Distinct roles, one shared direction."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {divisions.map((division) => (
              <FeatureCard key={division.title} feature={division}>
                <CtaLink
                  link={division.link}
                  variant="outlineNavy"
                  size="default"
                  className="[&]:whitespace-normal"
                />
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={network.infrastructure.eyebrow}
            title={network.infrastructure.title}
            description={<p>{network.infrastructure.description}</p>}
          />
          <div className="mt-12">
            <EcosystemArchitecture />
          </div>
          <div className="mt-8">
            <RoadmapNote>{network.overview.note}</RoadmapNote>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {infrastructure.capabilities.map((capability) => (
              <span
                key={capability.title}
                className="rounded-full border border-teal/25 bg-teal/5 px-4 py-2 text-sm font-medium text-teal-deep"
              >
                {capability.title}
              </span>
            ))}
          </div>
          <CtaLink
            link={{ label: "Explore Network Infrastructure", to: "/infrastructure" }}
            className="mt-8"
          />
        </div>
      </section>

      <CtaBand {...partnerSection} />
    </>
  );
}
