import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  CtaLink,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { ExchangeProviderDiagram } from "@/components/site/NetworkDiagrams";
import { exchange } from "@/content/ecosystem";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/exchange")({
  head: () =>
    pageHead(
      "AVENOR Exchange",
      "AVENOR Exchange is a planned healthcare collaboration and capacity exchange for structured referrals, specialist collaboration and coordinated clinical capacity.",
      "/exchange",
    ),
  component: ExchangePage,
});

function ExchangePage() {
  return (
    <>
      <PageHero {...exchange.hero}>
        <CtaLink
          link={{ label: "Explore the Exchange", to: "/exchange", hash: "capacity" }}
          variant="gold"
        />
        <CtaLink
          link={{ label: "Join the Provider Network", to: "/partnerships" }}
          variant="outlineLight"
          arrow={false}
        />
      </PageHero>

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow={exchange.introduction.eyebrow}
            title={exchange.introduction.title}
            className="lg:col-span-5"
          />
          <div className="space-y-5 text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {exchange.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Structured Referrals"
            title="A clear workflow for provider-to-provider coordination."
            description={
              <p>
                Proposed referral capabilities include requests, clinical context, urgency
                indicators, consent-based information transfer, supporting documents, review, status
                updates and appropriate return reports.
              </p>
            }
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exchange.referralSteps.map((step, index) => (
              <li key={step} className="rounded-md border border-border bg-card p-5 shadow-card">
                <span className="font-display text-sm font-bold tracking-widest text-gold">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-semibold">{step}</h3>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Explanatory future workflow only. This website does not provide a clinical referral
            system or accept patient records.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Specialist Matching"
              title="Clinical suitability comes first."
              description={
                <p>
                  AVENOR Exchange is intended to support provider review, not make clinical
                  decisions. Matching is a future concept and is not currently automated.
                </p>
              }
            />
          </div>
          <div className="lg:col-span-7">
            <CheckList items={exchange.matchingCriteria} />
          </div>
        </div>
      </section>

      <section id="capacity" className="scroll-mt-24 bg-navy text-white">
        <div className="container-x py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Flagship concept · Planned
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
            Unlocking the Capacity Within Healthcare
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">
            Healthcare resources are not always evenly distributed. Some facilities have available
            appointment capacity, specialist expertise or equipment that other providers and
            patients may need. AVENOR Exchange aims to make this capacity visible and accessible
            across a trusted provider network.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
              {exchange.capacitySteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-4 rounded-md border border-white/15 bg-white/5 p-4"
                >
                  <span className="font-display text-sm font-bold text-gold">0{index + 1}</span>
                  <span className="text-sm leading-relaxed text-white/85">{step}</span>
                </li>
              ))}
            </ol>
            <aside className="rounded-md border border-gold/40 bg-white/5 p-6 lg:col-span-4">
              <h3 className="font-semibold text-white">Illustrative examples</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                {exchange.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </aside>
          </div>
          <p className="mt-8 max-w-4xl border-l-2 border-gold pl-4 text-sm leading-relaxed text-white/75">
            This is a proposed, professionally coordinated healthcare network, not an unrestricted
            patient marketplace. Clinical decisions remain with qualified providers; patients retain
            choice.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow="Provider Collaboration"
            title="Keeping providers connected through the care journey."
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <CheckList items={exchange.collaboration} />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Illustrative Provider Network"
            title="Connecting clinical requirements, expertise and facilities."
          />
          <div className="mt-12">
            <ExchangeProviderDiagram />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-foreground/70">
            AVENOR Exchange is intended to coordinate connections between clinical requirements,
            qualified professionals and suitable facilities.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading eyebrow="Who Could Benefit" title="A network designed for shared care." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {exchange.audiences.map((audience) => (
              <FeatureCard key={audience.title} feature={audience} />
            ))}
          </div>
          <div className="mt-8">
            <RoadmapNote>
              AVENOR Exchange is planned and not yet available. No live referrals, specialist
              matching or capacity exchange take place through this website.
            </RoadmapNote>
          </div>
        </div>
      </section>

      <CtaBand {...exchange.cta} />
    </>
  );
}
