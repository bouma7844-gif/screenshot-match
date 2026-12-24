import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target } from "lucide-react";

import {
  CtaLink,
  CtaBand,
  FeatureCard,
  IconTile,
  PageHero,
  RoadmapNote,
  SectionHeading,
  StatusBadge,
} from "@/components/site/blocks";
import { about } from "@/content/about";
import { partnerSection } from "@/content/home";
import { corporateDomains } from "@/content/research";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About AVENOR",
      "Learn about AVENOR's healthcare technology focus, proposed corporate divisions, long-term vision and approach to research and innovation.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero {...about.hero} />

      <section id="our-story" className="scroll-mt-24 bg-background">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <SectionHeading
            eyebrow={about.intro.eyebrow}
            title={about.intro.title}
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/80 lg:col-span-7">
            {about.intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="vision" className="scroll-mt-24 border-y border-border bg-surface">
        <div className="container-x grid gap-6 py-20 md:grid-cols-2 lg:py-28">
          {[
            { ...about.vision, icon: Eye },
            { ...about.mission, icon: Target },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-border bg-card p-9 shadow-card lg:p-12"
            >
              <IconTile icon={item.icon} className="bg-teal" />
              <h2 className="mt-7 text-2xl font-bold sm:text-3xl">{item.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="corporate-direction" className="scroll-mt-24 bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={about.corporateDirection.eyebrow}
            title={about.corporateDirection.title}
            description={<p>{about.corporateDirection.description}</p>}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {corporateDomains.map((domain) => (
              <FeatureCard key={domain.title} feature={domain}>
                <CtaLink
                  link={domain.link}
                  variant="outlineNavy"
                  size="default"
                  className="[&]:whitespace-normal"
                />
              </FeatureCard>
            ))}
          </div>
          <div className="mt-8">
            <RoadmapNote>
              These are proposed areas of operation within AVENOR. They are not represented as
              separate registered companies, and the planned domains are not currently available
              services.
            </RoadmapNote>
          </div>
        </div>
      </section>

      <section id="governance" className="scroll-mt-24 border-y border-border bg-surface">
        <div className="container-x grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <SectionHeading
            eyebrow={about.governance.eyebrow}
            title={about.governance.title}
            className="lg:col-span-5"
          />
          <p className="text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {about.governance.description}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.items.map((value, index) => (
              <div key={value.title} className="border-t border-navy/15 pt-6">
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-gold">
                  0{index + 1}
                </span>
                <value.icon
                  aria-hidden="true"
                  className="mt-5 h-7 w-7 text-teal"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ambition" className="relative scroll-mt-24 overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
        <div className="container-x relative py-20 lg:py-28">
          <SectionHeading
            onDark
            eyebrow={about.ambition.eyebrow}
            title={about.ambition.title}
            description={about.ambition.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          />
          <ol className="mt-14 grid gap-6 lg:grid-cols-3">
            {about.ambition.stages.map((stage) => (
              <li key={stage.title} className="rounded-lg border border-white/15 bg-white/5 p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    {stage.label}
                  </span>
                  <StatusBadge status={stage.status} onDark />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{stage.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand {...partnerSection} />
    </>
  );
}
