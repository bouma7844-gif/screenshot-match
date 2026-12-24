import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  CtaLink,
  FeatureCard,
  IconTile,
  PageHero,
  SectionHeading,
  StatusBadge,
} from "@/components/site/blocks";
import { partnerSection } from "@/content/home";
import { solutions } from "@/content/solutions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/solutions")({
  head: () =>
    pageHead(
      "Solutions",
      "AVENOR's planned technology roadmap: patient discovery, provider collaboration, referral coordination and digital communication, with AVENOR Connect and AVENOR Exchange.",
      "/solutions",
    ),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero {...solutions.hero} />

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={solutions.capabilitiesHeading.eyebrow}
            title={solutions.capabilitiesHeading.title}
            description={<p>{solutions.capabilitiesHeading.description}</p>}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.capabilities.map((capability) => (
              <FeatureCard key={capability.title} feature={capability} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x space-y-8 py-20 lg:py-28">
          <SectionHeading
            eyebrow="Products"
            title="Introducing AVENOR Connect and AVENOR Exchange."
            className="mb-14"
          />
          {solutions.products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="grid scroll-mt-28 overflow-hidden rounded-lg border border-border bg-card shadow-card lg:grid-cols-12"
            >
              <div className="relative bg-navy p-9 text-white lg:col-span-5 lg:p-12">
                <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <IconTile icon={product.icon} className="bg-teal" />
                    <StatusBadge status={product.status} onDark />
                  </div>
                  <h3 className="mt-8 text-3xl font-extrabold uppercase tracking-[0.08em] text-white">
                    {product.name}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/75">{product.tagline}</p>
                </div>
              </div>
              <div className="p-9 lg:col-span-7 lg:p-12">
                <p className="text-lg leading-relaxed text-foreground/80">{product.description}</p>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                  Planned features
                </p>
                <CheckList items={[...product.features]} className="mt-4" />
                <CtaLink link={product.link} variant="outlineNavy" size="lg" className="mt-9" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand {...partnerSection} />
    </>
  );
}
