import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureCard,
  FramedImage,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { patients } from "@/content/audiences";
import { images } from "@/content/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/patients")({
  head: () =>
    pageHead(
      "For Patients",
      "AVENOR is developing technology intended to help patients discover appropriate healthcare providers and experience better-connected care.",
      "/patients",
    ),
  component: PatientsPage,
});

function PatientsPage() {
  return (
    <>
      <PageHero {...patients.hero} />

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={patients.aimsHeading.eyebrow}
            title={patients.aimsHeading.title}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {patients.aims.map((aim) => (
              <FeatureCard key={aim.title} feature={aim} />
            ))}
          </div>
          <div className="mt-10 max-w-4xl">
            <RoadmapNote>{patients.note}</RoadmapNote>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <SectionHeading
              eyebrow={patients.principles.eyebrow}
              title={patients.principles.title}
            />
            <dl className="mt-10 space-y-8">
              {patients.principles.items.map((item) => (
                <div key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                  <item.icon aria-hidden="true" className="mt-1 h-7 w-7 text-teal" strokeWidth={1.5} />
                  <div>
                    <dt className="font-display text-lg font-bold text-navy">{item.title}</dt>
                    <dd className="mt-1.5 leading-relaxed text-foreground/75">{item.description}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <FramedImage {...images.patients} className="aspect-[3/2] w-full" />
        </div>
      </section>

      <CtaBand {...patients.cta} />
    </>
  );
}
