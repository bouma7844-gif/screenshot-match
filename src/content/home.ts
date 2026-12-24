/** Homepage content. Edit the text here; the layout lives in src/routes/index.tsx. */
import { Globe, GraduationCap, HeartPulse, MessagesSquare, Share2 } from "lucide-react";

import type { Feature } from "@/components/site/blocks";
import type { NavLink } from "./site";

export const hero = {
  eyebrow: "Global Healthcare Technology & Innovation",
  headlineLines: ["Healthcare,", "Without Boundaries."],
  subheading: "Connecting healthcare. Advancing science. Building the future of medicine.",
  description:
    "AVENOR is initially focused on healthcare technology, developing digital infrastructure, collaboration systems and technology-enabled solutions. Our long-term ambition is to grow into a diversified healthcare group advancing life sciences, diagnostics, medical technology, education and research.",
  primary: { label: "Explore Our Network", to: "/network" } satisfies NavLink,
  secondary: { label: "Explore Research & Innovation", to: "/research" } satisfies NavLink,
  statements: ["Connecting healthcare.", "Advancing science.", "Building what's next."],
};

export const connectedFuture = {
  eyebrow: "Our Corporate Direction",
  title: "Healthcare Technology Today. Innovation for Tomorrow.",
  paragraphs: [
    "AVENOR's initial focus is healthcare technology: digital infrastructure, connected systems and collaboration tools designed for healthcare providers and institutions.",
    "Over time, AVENOR aims to develop capabilities across life sciences, biotechnology, medical technology, diagnostics, professional education and research.",
    "These are proposed corporate divisions and areas of operation that may begin within AVENOR; they do not imply separate registered companies or services already in operation.",
  ],
};

export const ecosystem = {
  eyebrow: "Healthcare Network Services",
  title: "Connected services within a broader corporate vision.",
  description:
    "AVENOR's proposed healthcare network brings together five complementary services. Dental healthcare is the initial vertical; the other services are planned within a wider technology and innovation group.",
  cards: [
    {
      icon: HeartPulse,
      title: "AVENOR Dental",
      description:
        "Connecting dental professionals, clinics, laboratories and patients through a dedicated digital dental network.",
      status: "In development",
      link: { label: "Explore AVENOR Dental", to: "/dental" },
    },
    {
      icon: Share2,
      title: "AVENOR Exchange",
      description:
        "Enabling structured referrals, specialist collaboration and the coordinated use of healthcare capacity.",
      status: "Planned",
      link: { label: "Explore AVENOR Exchange", to: "/exchange" },
    },
    {
      icon: GraduationCap,
      title: "AVENOR Academy",
      description:
        "Connecting healthcare professionals through specialist-led education, mentorship and knowledge exchange.",
      status: "Planned",
      link: { label: "Explore AVENOR Academy", to: "/academy" },
    },
    {
      icon: MessagesSquare,
      title: "AVENOR Connect",
      description:
        "Supporting communication and continuity between patients, providers and healthcare services.",
      status: "Planned",
      link: { label: "Explore AVENOR Connect", to: "/connect" },
    },
    {
      icon: Globe,
      title: "AVENOR Health",
      description:
        "A long-term vision for extending the AVENOR network across additional healthcare specialties and disciplines.",
      status: "Planned",
      link: { label: "Explore Our Vision", to: "/health" },
    },
  ] satisfies (Feature & { link: NavLink })[],
};

export const infrastructurePreview = {
  eyebrow: "Shared Infrastructure",
  title: "The Infrastructure Behind Connected Healthcare",
  description:
    "A connected healthcare ecosystem requires more than individual digital services. AVENOR's shared infrastructure is being designed to support appropriate integrations, consistent standards, operational coordination and useful network insights.",
  capabilities: [
    "AVENOR Integration",
    "AVENOR Standards",
    "AVENOR Operations",
    "AVENOR Intelligence",
  ],
  cta: { label: "Discover Our Infrastructure", to: "/infrastructure" } satisfies NavLink,
};

export const closingStatement = {
  eyebrow: "One Connected Network",
  title: "Healthcare works better when the people delivering it are connected.",
  description:
    "AVENOR is building the infrastructure, relationships and technology to make that possible.",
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
  eyebrow: "Strategic Partnerships",
  title: "Building healthcare technology and innovation together.",
  description:
    "AVENOR welcomes collaboration with healthcare providers, research institutions, universities, laboratories, technology companies and strategic partners.",
  primary: { label: "Explore Partnerships", to: "/partnerships" } satisfies NavLink,
};
