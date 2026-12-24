/** Solutions page content, including AVENOR Connect and AVENOR Exchange. */
import {
  Globe,
  MessagesSquare,
  Network,
  Search,
  Share2,
  UsersRound,
  Workflow,
} from "lucide-react";

import type { Feature } from "@/components/site/blocks";

export const solutions = {
  hero: {
    eyebrow: "Solutions",
    title: "Technology for a more connected healthcare system.",
    description:
      "AVENOR's planned technology roadmap brings together six capabilities, delivered through a family of connected products.",
  },
  capabilitiesHeading: {
    eyebrow: "Planned Capabilities",
    title: "Six capabilities on the AVENOR roadmap.",
    description:
      "Each capability below is part of AVENOR's planned technology roadmap. They are in design or development and are not yet available.",
  },
  capabilities: [
    {
      icon: Search,
      title: "Patient Discovery",
      description:
        "Helping patients find appropriate healthcare providers based on their needs, with clear and reliable provider information.",
      status: "In development",
    },
    {
      icon: UsersRound,
      title: "Provider Collaboration",
      description:
        "Giving independent professionals a trusted space to connect, consult and work together across organisations.",
      status: "Planned",
    },
    {
      icon: Workflow,
      title: "Referral Coordination",
      description:
        "Structured referrals between providers, so that the right information travels with the patient.",
      status: "Planned",
    },
    {
      icon: MessagesSquare,
      title: "Digital Communication",
      description:
        "Secure, straightforward communication between patients and providers before and after a visit.",
      status: "Planned",
    },
    {
      icon: Network,
      title: "Healthcare Network Integration",
      description:
        "A framework for connecting with the systems providers already use, from practice software to laboratories.",
      status: "Planned",
    },
    {
      icon: Globe,
      title: "Future Cross-Border Coordination",
      description:
        "A longer-term ambition to support patients and providers who need to coordinate care across borders.",
      status: "Planned",
    },
  ] satisfies Feature[],
  products: [
    {
      id: "connect",
      icon: MessagesSquare,
      name: "AVENOR Connect",
      status: "Planned",
      tagline: "Patient-provider communication and digital healthcare connectivity.",
      description:
        "AVENOR Connect is planned as the patient-facing layer of the network: a way for patients to discover providers and stay in touch with them, and for providers to offer a simpler digital experience.",
      features: [
        "Provider discovery for patients",
        "Appointment requests and reminders",
        "Secure patient-provider messaging",
        "A consistent experience across participating providers",
      ],
      link: { label: "For Patients", to: "/patients" },
    },
    {
      id: "exchange",
      icon: Share2,
      name: "AVENOR Exchange",
      status: "Planned",
      tagline: "Provider collaboration and clinical referral coordination.",
      description:
        "AVENOR Exchange is planned as the professional layer of the network: a place for independent providers to collaborate, refer and coordinate care with colleagues, specialists and laboratories.",
      features: [
        "Structured clinical referrals",
        "Provider-to-provider collaboration",
        "Coordination with specialists and laboratories",
        "Visibility of referral progress",
      ],
      link: { label: "For Healthcare Providers", to: "/providers" },
    },
  ] as const,
};
