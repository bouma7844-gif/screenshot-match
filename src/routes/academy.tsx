import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  CtaLink,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { AcademyCollaborationDiagram } from "@/components/site/NetworkDiagrams";
import { academy } from "@/content/ecosystem";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/academy")({
  head: () =>
    pageHead(
      "AVENOR Academy",
      "AVENOR Academy is the planned professional education, mentorship and knowledge-sharing division of the AVENOR healthcare network.",
      "/academy",
    ),
  component: AcademyPage,
});

function AcademyPage() {
  return (
    <>
      <PageHero {...academy.hero}>
        <CtaLink
          link={{ label: "Explore Academy Programmes", to: "/academy", hash: "programmes" }}
          variant="gold"
        />
        <CtaLink
          link={{ label: "Become an Academy Partner", to: "/partnerships" }}
          variant="outlineLight"
          arrow={false}
        />
      </PageHero>

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow={academy.introduction.eyebrow}
            title={academy.introduction.title}
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {academy.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="programmes" className="scroll-mt-24 border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Planned Programmes"
            title="Professional learning, built around collaboration."
            description={
              <p>
                These programme concepts describe potential future capabilities. No courses,
                accreditation or clinical case-submission service are available through this site.
              </p>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {academy.programmes.map((programme) => (
              <FeatureCard key={programme.title} feature={programme} />
            ))}
          </div>
          <div className="mt-8">
            <RoadmapNote>
              Case discussions would require appropriate de-identification, moderation, privacy
              controls and clinical governance. This page does not accept or invite clinical case
              submissions. CPD certificates or accreditation would only be offered where formally
              authorised.
            </RoadmapNote>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Collaborative Learning"
            title="Expertise Without Geographic Boundaries"
          />
          <div className="mt-12">
            <AcademyCollaborationDiagram />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading eyebrow="Who Could Benefit" title="Learning that connects the network." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {academy.benefits.map((benefit) => (
              <FeatureCard key={benefit.title} feature={benefit} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand {...academy.cta} />
    </>
  );
}
