import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  CtaLink,
  FeatureCard,
  FramedImage,
  PageHero,
  RoadmapNote,
  SectionHeading,
  StatusBadge,
} from "@/components/site/blocks";
import { dental } from "@/content/audiences";
import { images } from "@/content/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/dental")({
  head: () =>
    pageHead(
      "AVENOR Dental",
      "AVENOR Dental is the proposed first healthcare vertical of the AVENOR network: dental provider discovery, appointments and specialist referrals.",
      "/dental",
    ),
  component: DentalPage,
});

function DentalPage() {
  return (
    <>
      <PageHero {...dental.hero}>
        <StatusBadge status="In development" onDark />
      </PageHero>

      <section className="bg-background">
        <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <SectionHeading
              eyebrow={dental.why.eyebrow}
              title={dental.why.title}
              description={dental.why.paragraphs.map((text) => <p key={text}>{text}</p>)}
            />
          </div>
          <FramedImage {...images.dental} className="aspect-[3/2] w-full" />
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={dental.capabilitiesHeading.eyebrow}
            title={dental.capabilitiesHeading.title}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {dental.capabilities.map((capability) => (
              <FeatureCard key={capability.title} feature={capability} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <div className="grid gap-6 md:grid-cols-2">
            {dental.audiences.map((audience) => (
              <article
                key={audience.title}
                className="rounded-lg border border-border bg-card p-9 shadow-card lg:p-12"
              >
                <h2 className="text-2xl font-bold sm:text-3xl">{audience.title}</h2>
                <CheckList items={audience.points} className="mt-7" />
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <RoadmapNote>{dental.note}</RoadmapNote>
            </div>
            <CtaLink link={{ label: "View All Solutions", to: "/solutions" }} variant="outlineNavy" />
          </div>
        </div>
      </section>

      <CtaBand {...dental.cta} />
    </>
  );
}
