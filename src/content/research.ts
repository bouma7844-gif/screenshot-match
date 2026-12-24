import {
  Activity,
  Dna,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Microscope,
  Search,
  Stethoscope,
} from "lucide-react";

import type { Feature } from "@/components/site/blocks";
import type { NavLink } from "./site";

export const corporateDomains: (Feature & { link: NavLink })[] = [
  {
    icon: Activity,
    title: "AVENOR Technologies",
    description:
      "The initial corporate focus: healthcare software, shared digital infrastructure and connected systems.",
    status: "In development" as const,
    link: { label: "Explore Our Technology", to: "/solutions" },
  },
  {
    icon: Dna,
    title: "AVENOR Life Sciences",
    description:
      "A proposed area for biotechnology, microbiology, biomedical research and biological innovation.",
    status: "Planned",
    link: { label: "Explore Life Sciences", to: "/research", hash: "life-sciences" },
  },
  {
    icon: HeartPulse,
    title: "AVENOR Medical",
    description:
      "A proposed area for medical technology, devices, healthcare service development and clinical technology partnerships.",
    status: "Planned",
    link: { label: "Explore Medical Technology", to: "/research", hash: "medical-technology" },
  },
  {
    icon: Search,
    title: "AVENOR Diagnostics",
    description:
      "A proposed area for diagnostic technology, laboratory innovation, research and future partnerships.",
    status: "Planned",
    link: { label: "Explore Diagnostics", to: "/research", hash: "diagnostics" },
  },
  {
    icon: GraduationCap,
    title: "AVENOR Academy",
    description:
      "Professional education, continuing development, mentorship and knowledge-sharing concepts.",
    status: "Planned",
    link: { label: "Explore AVENOR Academy", to: "/academy" },
  },
  {
    icon: Lightbulb,
    title: "AVENOR Research & Innovation",
    description:
      "A proposed corporate function for scientific research, technology development and responsible innovation.",
    status: "Planned",
    link: { label: "Explore Research & Innovation", to: "/research" },
  },
];

export const research = {
  hero: {
    eyebrow: "Research & Innovation",
    title: "Advancing Healthcare Through Science and Innovation.",
    description:
      "AVENOR aims to develop research, technology and institutional partnerships that can contribute to the future of healthcare.",
  },
  introduction: {
    eyebrow: "A Developing Corporate Function",
    title: "From scientific questions to responsible innovation.",
    paragraphs: [
      "AVENOR's long-term direction extends beyond healthcare connectivity into life sciences, medical technology, diagnostics, education and research. These are proposed areas of operation within AVENOR; they do not imply separate registered companies or currently operating services.",
      "Research concepts and future portfolio areas will be presented with clear development status. No publications, validated products, clinical results or completed partnerships are claimed here unless verified and published.",
    ],
  },
  areas: [
    {
      id: "life-sciences",
      icon: Microscope,
      title: "Life Sciences",
      description:
        "Potential areas include biotechnology, microbiology, biomedical research and work related to antimicrobial resistance.",
      status: "Planned",
    },
    {
      id: "biotechnology",
      icon: Dna,
      title: "Biotechnology",
      description:
        "Exploring biological and biomaterial approaches that may inform future healthcare technologies.",
      status: "Planned",
    },
    {
      id: "medical-technology",
      icon: Stethoscope,
      title: "Medical Technology",
      description:
        "A proposed area for medical device and equipment innovation, clinical technology partnerships and future healthcare service development.",
      status: "Planned",
    },
    {
      id: "diagnostics",
      icon: FlaskConical,
      title: "Diagnostics",
      description:
        "Potential work in diagnostic technology, laboratory innovation, research and laboratory partnerships.",
      status: "Planned",
    },
  ] satisfies (Feature & { id: string })[],
  project: {
    title: "Project 001: Dual-Trigger Biofilm-Responsive Bacteriophage Coating for Dental Implants",
    summary:
      "A proposed research concept involving a smart polymer coating designed to investigate release of lytic bacteriophages in response to two conditions associated with dental implant biofilms.",
    triggers: ["Biofilm-associated enzymatic activity", "Acidic pH conditions"],
    objective:
      "The research question is whether a responsive material approach could be investigated for controlling bacterial biofilms around dental implants. This is a concept, not a treatment or validated product.",
    disciplines: [
      "Microbiology and bacteriophage biology",
      "Biotechnology",
      "Polymer and materials science",
      "Biomedical engineering",
      "Clinical dentistry",
    ],
    status: "In development" as const,
  },
  portfolio: {
    id: "innovation",
    title: "A portfolio developed responsibly",
    points: [
      "Research concepts and project development",
      "Scientific partnerships and research dissemination",
      "Technology and intellectual property initiatives",
      "Innovation opportunities and evaluation of viable outcomes",
    ],
    note: "No publications, intellectual property filings, prototypes, research outcomes or clinical validation are claimed on this page. Future studies would require appropriate institutional collaboration, ethics and regulatory review, and any applicable biosafety approvals.",
  },
  cta: {
    eyebrow: "Research Partnerships",
    title: "Build the future of healthcare innovation together.",
    description:
      "We welcome conversations with research institutions, universities, scientific teams and technology partners interested in responsible collaboration.",
    primary: { label: "Discuss a Research Partnership", to: "/partnerships" },
  } as const,
};
