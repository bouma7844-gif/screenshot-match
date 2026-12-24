import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  CtaLink,
  Eyebrow,
  FeatureCard,
  FramedImage,
  SectionHeading,
} from "@/components/site/blocks";
import { GlobeVisual } from "@/components/site/GlobeVisual";
import { corporateDomains } from "@/content/research";
import {
  connectedFuture,
  closingStatement,
  ecosystem,
  globalSection,
  hero,
  infrastructurePreview,
  partnerSection,
  providerSection,
} from "@/content/home";
import { images } from "@/content/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Global Healthcare Technology & Innovation",
      "Healthcare, Without Boundaries. AVENOR is developing healthcare technology with a long-term ambition across life sciences, diagnostics, medical technology, education and research.",
      "/",
    ),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="container-x grid items-center gap-14 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 lg:col-span-6">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl xl:text-7xl">
              {hero.headlineLines.map((line, index) => (
                <span key={line} className={index === 0 ? "block" : "block text-teal"}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-xl font-display text-xl font-medium leading-snug text-navy sm:text-2xl">
              {hero.subheading}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
              {hero.description}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <CtaLink link={hero.primary} />
              <CtaLink link={hero.secondary} variant="outlineNavy" arrow={false} />
            </div>
          </div>

          <div className="relative animate-in fade-in duration-1000 lg:col-span-6 lg:pl-8">
            <FramedImage {...images.hero} priority className="aspect-[4/5] max-h-[40rem] w-full" />
            <div className="absolute -left-2 bottom-8 hidden max-w-[17rem] rounded-md border-l-2 border-gold bg-navy px-6 py-5 text-white shadow-lift sm:block lg:-left-4">
              <ul className="space-y-1.5 font-display text-sm font-semibold tracking-wide">
                {hero.statements.map((statement) => (
                  <li key={statement}>{statement}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Corporate Direction */}
      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={connectedFuture.eyebrow}
            title={connectedFuture.title}
            description={connectedFuture.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
        </div>
      </section>

      {/* Section 3: One Network. Multiple Possibilities. */}
      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={ecosystem.eyebrow}
            title={ecosystem.title}
            description={<p>{ecosystem.description}</p>}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {ecosystem.cards.map((card) => (
              <FeatureCard key={card.title} feature={card}>
                <CtaLink
                  link={card.link}
                  variant="outlineNavy"
                  size="default"
                  className="[&]:whitespace-normal"
                />
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={infrastructurePreview.eyebrow}
              title={infrastructurePreview.title}
              description={<p>{infrastructurePreview.description}</p>}
            />
          </div>
          <div className="lg:col-span-5">
            <ul className="grid gap-3 sm:grid-cols-2">
              {infrastructurePreview.capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="flex items-center gap-3 rounded-md border border-border bg-card p-4 text-sm font-semibold text-navy shadow-card"
                >
                  <span className="font-display text-xs font-bold tracking-widest text-gold">
                    0{index + 1}
                  </span>
                  {capability}
                </li>
              ))}
            </ul>
            <CtaLink link={infrastructurePreview.cta} className="mt-7" />
          </div>
        </div>
      </section>

      {/* Section 4: Built Around Healthcare Providers */}
      <section className="bg-surface">
        <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <FramedImage {...images.providers} className="aspect-[4/5] max-h-[38rem] w-full" />
          <div>
            <SectionHeading
              eyebrow={providerSection.eyebrow}
              title={providerSection.title}
              description={providerSection.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            />
            <CheckList items={providerSection.benefits} className="mt-8" />
            <CtaLink link={providerSection.cta} variant="teal" className="mt-10" />
          </div>
        </div>
      </section>

      {/* Section 5: Connecting Healthcare Across Borders */}
      <section className="bg-background">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <SectionHeading
              eyebrow={globalSection.eyebrow}
              title={globalSection.title}
              description={<p>{globalSection.description}</p>}
            />
            <CtaLink link={globalSection.cta} className="mt-10" />
          </div>
          <figure className="order-first lg:order-none">
            <GlobeVisual className="mx-auto w-full max-w-[32rem]" />
            <figcaption className="mt-4 text-center text-xs text-muted-foreground">
              {globalSection.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-16 text-center lg:py-20">
          <Eyebrow>{closingStatement.eyebrow}</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-bold leading-tight text-balance sm:text-4xl">
            {closingStatement.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-foreground/75">
            {closingStatement.description}
          </p>
        </div>
      </section>

      {/* Section 6: Partner With AVENOR */}
      <CtaBand {...partnerSection} />
    </>
  );
}
