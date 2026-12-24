import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
  StatusBadge,
} from "@/components/site/blocks";
import { PartnershipForm } from "@/components/site/PartnershipForm";
import { partnerships } from "@/content/audiences";
import { pageHead } from "@/lib/seo";
import juvetechMediaLogo from "../../juvetech media.png";

export const Route = createFileRoute("/partnerships")({
  head: () =>
    pageHead(
      "Strategic Partnerships",
      "Explore strategic partnerships with AVENOR across healthcare providers, hospitals, academic institutions, technology companies and other organisations.",
      "/partnerships",
    ),
  component: PartnershipsPage,
});

function PartnershipsPage() {
  return (
    <>
      <PageHero {...partnerships.hero}>
        <StatusBadge status="Partner exploration" onDark />
      </PageHero>

      <section className="border-b border-border bg-surface">
        <div className="container-x py-16 lg:py-20">
          <SectionHeading eyebrow="Technology Partner" title="Juvetech Media" />
          <div className="mt-8 flex w-fit items-center justify-center rounded-lg border border-border bg-white p-4 shadow-card">
            <img
              src={juvetechMediaLogo}
              alt="Juvetech Media"
              className="h-52 w-52 object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.whoHeading.eyebrow}
            title={partnerships.whoHeading.title}
          />
          <div className="mt-8 max-w-3xl">
            <RoadmapNote>{partnerships.whoHeading.note}</RoadmapNote>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {partnerships.who.map((item) => (
              <FeatureCard key={item.title} feature={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.formsHeading.eyebrow}
            title={partnerships.formsHeading.title}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {partnerships.forms.map((item) => (
              <FeatureCard key={item.title} feature={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 border-y border-border bg-surface">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Partnership Enquiry"
              title="Tell us about your organisation."
              description={
                <p>
                  Share your area of interest and the kind of collaboration you would like to
                  explore.
                </p>
              }
            />
            <p className="mt-7 rounded-md border-l-2 border-gold bg-card px-5 py-4 text-sm leading-relaxed text-foreground/75">
              Secure online enquiry delivery is not configured in this deployment. The form
              validates entries in your browser only and does not send or store them.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-7 shadow-card sm:p-9 lg:col-span-7">
            <PartnershipForm />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow={partnerships.process.eyebrow}
            title={partnerships.process.title}
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {partnerships.process.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-6">
                <span className="font-display text-4xl font-extrabold text-gold">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-foreground/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand {...partnerships.cta} />
    </>
  );
}
