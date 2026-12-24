import type { LegalSection } from "@/content/legal";
import { lastUpdated } from "@/content/legal";
import { PageHero } from "./blocks";

export function LegalPage({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} />
      <section className="bg-background">
        <div className="container-x py-16 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
            <div className="mt-10 space-y-12">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-bold sm:text-2xl">{section.heading}</h2>
                  <div className="mt-4 space-y-4 leading-relaxed text-foreground/80">
                    {section.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
