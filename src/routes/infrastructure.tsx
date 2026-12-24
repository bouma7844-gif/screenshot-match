import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureCard,
  PageHero,
  RoadmapNote,
  SectionHeading,
} from "@/components/site/blocks";
import { EcosystemArchitecture } from "@/components/site/NetworkDiagrams";
import { infrastructure } from "@/content/ecosystem";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/infrastructure")({
  head: () =>
    pageHead(
      "Network Infrastructure",
      "Learn how AVENOR's proposed shared infrastructure supports integration, standards, operations and intelligence across its healthcare network services.",
      "/infrastructure",
    ),
  component: InfrastructurePage,
});

function InfrastructurePage() {
  return (
    <>
      <PageHero {...infrastructure.hero} />

      <section className="bg-background">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <SectionHeading
            eyebrow="One Shared Foundation"
            title="Infrastructure that connects the entire ecosystem."
            className="lg:col-span-5"
          />
          <p className="text-lg leading-relaxed text-foreground/75 lg:col-span-7">
            {infrastructure.introduction}
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Four Shared Capabilities"
            title="A common foundation, not another division."
            description={
              <p>
                These capabilities are intended to support AVENOR Dental, Exchange, Academy, Connect
                and Health together as network services within AVENOR's broader corporate direction.
              </p>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {infrastructure.capabilities.map((capability) => (
              <div key={capability.id} id={capability.id} className="scroll-mt-28">
                <FeatureCard feature={capability} />
              </div>
            ))}
          </div>
          <div className="mt-8">
            <RoadmapNote>
              These are planned infrastructure capabilities, not a description of currently
              operational integrations, verification services or analytics. Provider verification
              would not by itself guarantee clinical quality or treatment outcomes.
            </RoadmapNote>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-20 lg:py-28">
          <SectionHeading
            eyebrow="Proposed Architecture"
            title="Five network services. One shared infrastructure."
            description={
              <p>
                These five services form AVENOR's healthcare network layer. They sit within the
                company's broader proposed corporate portfolio and share infrastructure and platform
                foundations.
              </p>
            }
          />
          <div className="mt-12">
            <EcosystemArchitecture />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-start lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Trust and Governance"
              title="Built Around Trust, Privacy and Accountability"
              description={
                <p>
                  Responsible healthcare technology requires thoughtful governance from the start.
                  The following are design requirements for future services, not claims that they
                  are already implemented.
                </p>
              }
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                "Appropriate access controls and secure authentication",
                "Encryption for information in transit and at rest",
                "Consent management and data minimisation",
                "Auditability and secure information exchange",
                "Clear retention policies and incident response",
                "Responsible healthcare technology governance",
              ].map((requirement) => (
                <li
                  key={requirement}
                  className="border-l-2 border-teal/50 py-1 pl-4 text-sm leading-relaxed text-foreground/80"
                >
                  {requirement}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm leading-relaxed text-foreground/70">
              For deployment in Kenya, applicable requirements include the Data Protection Act, 2019
              and guidance from the Office of the Data Protection Commissioner. This information is
              not legal advice and does not claim that AVENOR has achieved compliance, certification
              or independent security verification.
            </p>
          </div>
        </div>
      </section>

      <CtaBand {...infrastructure.cta} />
    </>
  );
}
