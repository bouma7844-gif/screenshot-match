/** Homepage content. Edit the text here; the layout lives in src/routes/index.tsx. */
import {
  Globe,
  HeartPulse,
  MessagesSquare,
  Share2,
  Stethoscope,
  UsersRound,
  Waypoints,
} from "lucide-react";

import type { Feature } from "@/components/site/blocks";
import type { NavLink } from "./site";

export const hero = {
  eyebrow: "Global Healthcare Network",
  headlineLines: ["Healthcare,", "Without Boundaries."],
  subheading:
    "Building the connections that bring patients, healthcare providers and clinical expertise together.",
  description:
    "AVENOR is developing a connected healthcare ecosystem designed to improve access, strengthen provider collaboration and simplify the coordination of care.",
  primary: { label: "Explore Our Network", to: "/network" } satisfies NavLink,
  secondary: { label: "Become a Partner", to: "/partnerships" } satisfies NavLink,
  statements: ["Connecting patients.", "Empowering providers.", "Advancing care."],
};

export const connectedFuture = {
  eyebrow: "Our Purpose",
  title: "A More Connected Future for Healthcare",
  paragraphs: [
    "Healthcare works better when patients, providers and clinical expertise can connect.",
    "AVENOR is developing technology designed to support more accessible and coordinated healthcare experiences.",
  ],
  cards: [
    {
      icon: UsersRound,
      title: "Connected Patients",
      description: "Helping patients discover appropriate healthcare providers.",
    },
    {
      icon: Stethoscope,
      title: "Empowered Providers",
      description:
        "Creating opportunities for independent healthcare professionals to collaborate.",
    },
    {
      icon: Waypoints,
      title: "Coordinated Care",
      description:
        "Developing tools to support communication, referrals and healthcare coordination.",
    },
  ] satisfies Feature[],
};

export const ecosystem = {
  eyebrow: "The Proposed Ecosystem",
  title: "One Network. Multiple Possibilities.",
  description:
    "AVENOR is planned as a family of connected services, introduced in stages. Dental healthcare is the proposed starting point; the remaining services are planned or future developments and are not yet available.",
  cards: [
    {
      icon: HeartPulse,
      title: "AVENOR Dental",
      description: "Dental provider discovery, appointments and specialist referrals.",
      status: "In development",
      link: { label: "Explore", to: "/dental" },
    },
    {
      icon: Share2,
      title: "AVENOR Exchange",
      description: "Provider collaboration and clinical referral coordination.",
      status: "Planned",
      link: { label: "Explore", to: "/solutions", hash: "exchange" },
    },
    {
      icon: MessagesSquare,
      title: "AVENOR Connect",
      description: "Patient-provider communication and digital healthcare connectivity.",
      status: "Planned",
      link: { label: "Explore", to: "/solutions", hash: "connect" },
    },
    {
      icon: Globe,
      title: "AVENOR Health",
      description: "A future framework for expansion into additional healthcare specialties.",
      status: "Future",
      link: { label: "Explore", to: "/about", hash: "ambition" },
    },
  ] satisfies (Feature & { link: NavLink })[],
};

export const providerSection = {
  eyebrow: "For Providers",
  title: "Built Around Healthcare Providers",
  paragraphs: [
    "Independent providers are the foundation of good healthcare. AVENOR's vision begins with them: technology that respects clinical independence while making it easier to be found, to collaborate and to coordinate care.",
  ],
  benefits: [
    "Digital visibility",
    "Patient discovery",
    "Professional collaboration",
    "Referral coordination",
    "Future network integrations",
  ],
  cta: { label: "Explore Provider Partnerships", to: "/providers" } satisfies NavLink,
};

export const globalSection = {
  eyebrow: "Our Vision",
  title: "Connecting Healthcare Across Borders",
  description:
    "Our long-term vision is to support a trusted international network that helps connect patients and independent healthcare providers.",
  caption: "Illustrative network visual. It does not represent current locations or operations.",
  cta: { label: "Discover Our Vision", to: "/about" } satisfies NavLink,
};

export const partnerSection = {
  eyebrow: "Partnerships",
  title: "Partner With AVENOR",
  description:
    "We are exploring partnerships with forward-thinking dental clinics, healthcare providers, hospitals and laboratories interested in the future of connected healthcare.",
  primary: { label: "Become a Healthcare Partner", to: "/partnerships" } satisfies NavLink,
  secondary: { label: "Contact Our Team", to: "/contact" } satisfies NavLink,
};
