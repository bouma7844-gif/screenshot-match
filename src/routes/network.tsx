import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  FramedImage,
  IconTile,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { NetworkDiagram } from "@/components/site/NetworkDiagram";
import { partnerSection } from "@/content/home";
import { images } from "@/content/images";
import { network } from "@/content/network";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/network")({
  head: () =>
    pageHead(
      "Our Network",
      "The proposed AVENOR healthcare network: how patients, dental clinics, hospitals, specialists, laboratories and technology partners could benefit from a connected ecosystem.",
    ),
  component: NetworkPage,
});

function NetworkPage() {
  return (
    <>
      <PageHero {...network.hero} />

      <section className="bg-background">
        <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div>
            <SectionHeading
              eyebrow={network.overview.eyebrow}
              title={network.overview.title}
              description={network.overview.paragraphs.map((text) => <p key={text}>{text}</p>)}
            />
            <div className="mt-8">
              <RoadmapNote>{network.overview.note}</RoadmapNote>
            </div>
          </div>
          <NetworkDiagram participants={network.participants} />
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={network.participantsHeading.eyebrow}
            title={network.participantsHeading.title}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {network.participants.map((participant) => (
              <article
                key={participant.title}
                className="rounded-lg border border-border bg-card p-8 shadow-card lg:p-10"
              >
                <div className="flex items-center gap-4">
                  <IconTile icon={participant.icon} />
                  <h3 className="text-2xl font-bold">{participant.title}</h3>
                </div>
                <p className="mt-5 leading-relaxed text-foreground/75">{participant.summary}</p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                  Potential benefits
                </p>
                <CheckList items={participant.benefits} className="mt-4" compact />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <FramedImage {...images.patients} className="aspect-[3/2] w-full sm:mr-4" />
        </div>
      </section>

      <CtaBand {...partnerSection} />
    </>
  );
}
