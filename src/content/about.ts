/** About AVENOR page content. */
import {
  Accessibility,
  Award,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";

export const about = {
  hero: {
    eyebrow: "About AVENOR",
    title: "Building Technology for the Future of Healthcare.",
    description:
      "AVENOR is a healthcare technology and innovation company developing digital infrastructure and collaboration systems, with a long-term ambition across science, diagnostics, medical technology and research.",
  },
  intro: {
    eyebrow: "Who We Are",
    title: "Healthcare technology is our starting point.",
    paragraphs: [
      "AVENOR is initially focused on developing digital healthcare infrastructure, collaboration systems and technology-enabled solutions that connect providers, facilities, specialists and patients.",
      "Over the long term, AVENOR aims to expand into life sciences, biotechnology, medical technology, diagnostics, professional education and research. We believe the future of healthcare depends on both scientific progress and the systems that bring expertise and innovation into practice.",
      "AVENOR is at an early stage. These areas are proposed directions, not a claim that every service or division is already operating.",
    ],
  },
  corporateDirection: {
    eyebrow: "Corporate Direction",
    title: "A diversified healthcare group, developed progressively.",
    description:
      "AVENOR's proposed corporate divisions describe areas of operation that may initially sit within AVENOR. They do not imply separate registered companies or currently operational services.",
  },
  governance: {
    eyebrow: "Leadership and Governance",
    title: "Accountability grows with the organisation.",
    description:
      "AVENOR will publish leadership and governance information when it is formally established and verified. No leadership biographies, appointments or governance credentials are claimed on this website.",
  },
  vision: {
    title: "Our Vision",
    text: "To become an internationally oriented healthcare technology and innovation group advancing connected healthcare, scientific research and responsible technology development.",
  },
  mission: {
    title: "Our Mission",
    text: "To develop technology, infrastructure and partnerships that connect healthcare stakeholders and support scientific and medical innovation.",
  },
  values: {
    eyebrow: "Our Values",
    title: "The principles that guide what we build.",
    items: [
      {
        icon: ShieldCheck,
        title: "Trust and transparency",
        description: "We describe what AVENOR is, what it is not and what remains planned.",
      },
      {
        icon: Award,
        title: "Provider independence",
        description:
          "Healthcare providers retain their professional and organisational independence.",
      },
      {
        icon: Accessibility,
        title: "Patient welfare and choice",
        description: "Patient welfare and informed choice come first.",
      },
      {
        icon: Scale,
        title: "Accountability",
        description: "We act transparently and remain accountable for our role in the network.",
      },
      {
        icon: Stethoscope,
        title: "Clinical independence",
        description: "Qualified professionals retain responsibility for clinical decisions.",
      },
      {
        icon: HeartHandshake,
        title: "Institutional collaboration",
        description: "We believe collaboration can strengthen healthcare institutions.",
      },
      {
        icon: UsersRound,
        title: "Practical technology",
        description: "Technology should address real healthcare problems.",
      },
    ],
  },
  ambition: {
    eyebrow: "Our Long-Term Ambition",
    title: "A technology foundation for broader healthcare innovation.",
    paragraphs: [
      "AVENOR begins with healthcare technology: digital infrastructure, provider collaboration and connected healthcare systems.",
      "Over time, the company aims to develop capabilities across life sciences, medical technology, diagnostics, education and research, supported by strategic institutional and technology partnerships.",
    ],
    stages: [
      {
        label: "Initial focus",
        title: "Healthcare technology",
        text: "Digital infrastructure, connected systems and collaboration solutions are the starting point.",
        status: "In development",
      },
      {
        label: "Progressively",
        title: "Technology-enabled healthcare",
        text: "Network services, medical technology, diagnostics and professional education are proposed areas for future development.",
        status: "Planned",
      },
      {
        label: "Long-term ambition",
        title: "Research and innovation",
        text: "Scientific research, biotechnology and responsible innovation may broaden the company's work over time.",
        status: "Planned",
      },
    ] as const,
  },
};
