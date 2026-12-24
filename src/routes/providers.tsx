import { createFileRoute } from "@tanstack/react-router";

import {
  CheckList,
  CtaBand,
  FeatureCard,
  FramedImage,
  PageHero,
  SectionHeading,
} from "@/components/site/blocks";
import { providers } from "@/content/audiences";
import { images } from "@/content/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/providers")({
  head: () =>
    pageHead(
      "For Healthcare Providers",
      "How AVENOR aims to support independent healthcare providers: digital visibility, patient discovery, professional collaboration and referral coordination.",
      "/providers",
    ),
  component: ProvidersPage,
});

function ProvidersPage() {
  return (
    <>
      <PageHero {...providers.hero} />

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={providers.benefitsHeading.eyebrow}
            title={providers.benefitsHeading.title}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {providers.benefits.map((benefit) => (
              <FeatureCard key={benefit.title} feature={benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <FramedImage {...images.providers} className="aspect-[4/5] max-h-[36rem] w-full" />
          <div>
            <SectionHeading
              eyebrow={providers.principles.eyebrow}
              title={providers.principles.title}
              description={providers.principles.paragraphs.map((text) => <p key={text}>{text}</p>)}
            />
            <CheckList items={providers.principles.points} className="mt-8" />
          </div>
        </div>
      </section>

      <CtaBand {...providers.cta} />
    </>
  );
}
