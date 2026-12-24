import { ArrowDown, ArrowLeftRight, Network } from "lucide-react";

import { divisions, exchange, infrastructure } from "@/content/ecosystem";

export function EcosystemArchitecture() {
  return (
    <figure
      aria-label="AVENOR healthcare network architecture: five network services supported by shared infrastructure"
      className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-9"
    >
      <div className="mx-auto max-w-xl rounded-md bg-navy px-6 py-5 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Level 1</p>
        <h3 className="mt-2 text-2xl font-bold text-white">AVENOR</h3>
        <p className="mt-1 text-sm text-white/75">Healthcare Technology &amp; Innovation</p>
      </div>
      <ArrowDown aria-hidden="true" className="mx-auto my-3 h-6 w-6 text-teal" />
      <div className="rounded-md border border-border bg-surface p-5">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-teal">
          Level 2 · Five interconnected healthcare network services
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {divisions.map((division) => (
            <li
              key={division.title}
              className="flex min-h-20 items-center justify-center rounded-md border border-border bg-card px-3 py-4 text-center text-sm font-semibold text-navy"
            >
              {division.title}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs leading-relaxed text-foreground/70">
          These network services are part of AVENOR's wider proposed corporate portfolio.
        </p>
      </div>
      <ArrowDown aria-hidden="true" className="mx-auto my-3 h-6 w-6 text-teal" />
      <div className="rounded-md border-2 border-teal/40 bg-teal/5 p-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-teal">
          Level 3 · Shared Network Infrastructure
        </p>
        <p className="mt-2 text-center text-sm text-foreground/75">
          One shared foundation supports and connects all five network services.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {infrastructure.capabilities.map((capability) => (
            <li
              key={capability.title}
              className="rounded-md bg-white px-3 py-4 text-center text-sm font-semibold text-navy shadow-card"
            >
              {capability.title}
            </li>
          ))}
        </ul>
      </div>
      <ArrowDown aria-hidden="true" className="mx-auto my-3 h-6 w-6 text-teal" />
      <div className="rounded-md border border-navy/15 bg-navy/5 p-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Level 4 · Foundation
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {infrastructure.foundations.map((item) => (
            <li key={item} className="text-center text-sm text-foreground/80">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        Proposed architecture. Capabilities are design intentions and are not represented as
        operational services.
      </figcaption>
    </figure>
  );
}

const academyParticipants = [
  "Independent clinics",
  "Community facilities",
  "Hospitals",
  "Individual practitioners",
];

const learningChannels = [
  "Virtual education",
  "Case discussions",
  "Mentorship",
  "Professional collaboration",
];

export function AcademyCollaborationDiagram() {
  return (
    <figure
      aria-label="Illustrative two-way knowledge exchange between specialist expertise and healthcare providers"
      className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-9"
    >
      <div className="mx-auto max-w-2xl rounded-md bg-navy px-6 py-6 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Knowledge Hub</p>
        <h3 className="mt-2 text-xl font-bold text-white">
          Specialists · Universities · Experienced Clinicians · Academic Institutions
        </h3>
      </div>
      <div className="my-5 flex items-center justify-center gap-3 text-sm font-semibold text-teal">
        <span className="h-px w-8 bg-teal/40" />
        <ArrowLeftRight aria-hidden="true" className="h-5 w-5" />
        <span>Two-way learning and knowledge exchange</span>
        <span className="h-px w-8 bg-teal/40" />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {learningChannels.map((channel) => (
          <li
            key={channel}
            className="rounded-md border border-teal/20 bg-teal/5 px-3 py-4 text-center text-sm font-semibold text-navy"
          >
            {channel}
          </li>
        ))}
      </ul>
      <div className="my-5 flex justify-center">
        <ArrowDown aria-hidden="true" className="h-6 w-6 text-teal" />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {academyParticipants.map((participant) => (
          <li
            key={participant}
            className="rounded-md border border-border bg-surface px-3 py-4 text-center text-sm font-semibold text-navy"
          >
            {participant}
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        Illustrative model for planned professional learning and collaboration.
      </figcaption>
    </figure>
  );
}

export function ExchangeProviderDiagram() {
  return (
    <figure
      aria-label="Illustrative network showing a referring provider, specialist provider and supporting facility connected through AVENOR Exchange"
      className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-9"
    >
      <div className="grid items-center gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <NetworkNode title="Clinic A" detail="Referring Provider" />
        <ArrowLeftRight aria-hidden="true" className="mx-auto h-5 w-5 text-teal" />
        <NetworkNode title="AVENOR Exchange" detail="Illustrative Coordination" central />
        <ArrowLeftRight aria-hidden="true" className="mx-auto h-5 w-5 text-teal" />
        <NetworkNode title="Clinic B" detail="Specialist Provider" />
      </div>
      <ArrowDown aria-hidden="true" className="mx-auto my-4 h-6 w-6 text-teal" />
      <NetworkNode title="Clinic C" detail="Supporting Facility" className="mx-auto lg:max-w-sm" />
      <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        {exchange.introduction.title} · Illustrative only; this does not represent current clinical
        partnerships.
      </p>
    </figure>
  );
}

function NetworkNode({
  title,
  detail,
  central = false,
  className = "",
}: {
  title: string;
  detail: string;
  central?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border px-5 py-5 text-center ${
        central ? "border-teal bg-navy text-white" : "border-border bg-surface text-navy"
      } ${className}`}
    >
      {central ? <Network aria-hidden="true" className="mx-auto mb-2 h-5 w-5 text-gold" /> : null}
      <h3 className={`font-semibold ${central ? "text-white" : ""}`}>{title}</h3>
      <p className={`mt-1 text-sm ${central ? "text-white/75" : "text-foreground/70"}`}>{detail}</p>
    </div>
  );
}
