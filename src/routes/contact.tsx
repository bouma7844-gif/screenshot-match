import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { CheckList, PageHero } from "@/components/site/blocks";
import { ContactForm } from "@/components/site/ContactForm";
import { contact } from "@/content/contact";
import { hasConfiguredContactEmail, site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Contact the AVENOR team about healthcare partnerships, AVENOR Dental or general enquiries.",
      "/contact",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero {...contact.hero} />
      <section className="bg-surface">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="rounded-lg border border-border bg-card p-8 shadow-card lg:col-span-8 lg:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">{contact.formTitle}</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg bg-navy p-8 text-white">
              <h2 className="text-xl font-bold text-white">{contact.aside.title}</h2>
              <CheckList items={contact.aside.points} className="mt-6" compact onDark />
              {hasConfiguredContactEmail ? (
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6 text-sm font-semibold text-white hover:text-gold"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-gold" />
                  <span className="min-w-0 break-all">{site.contactEmail}</span>
                </a>
              ) : (
                <p className="mt-8 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/75">
                  Official contact details are awaiting configuration.
                </p>
              )}
            </div>
            <p className="rounded-md border-l-2 border-gold bg-card px-5 py-4 text-sm leading-relaxed text-foreground/75">
              {contact.aside.medicalNotice}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
