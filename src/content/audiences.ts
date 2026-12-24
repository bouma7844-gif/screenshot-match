/** Content for AVENOR Dental, For Healthcare Providers, For Patients and Partnerships. */
import {
  Building2,
  CalendarCheck,
  ClipboardList,
  Compass,
  Eye,
  FlaskConical,
  Handshake,
  HeartHandshake,
  Hospital,
  Lightbulb,
  Lock,
  MessagesSquare,
  Network,
  Puzzle,
  Route as RouteIcon,
  Search,
  School,
  Stethoscope,
  UserRoundCheck,
  UsersRound,
  Workflow,
} from "lucide-react";

import type { Feature } from "@/components/site/blocks";

export const dental = {
  hero: {
    eyebrow: "AVENOR Dental",
    title: "Where the AVENOR network is planned to begin.",
    description:
      "AVENOR Dental is the proposed initial healthcare vertical: provider discovery, appointments and specialist referrals for dental care.",
  },
  why: {
    eyebrow: "Why Dental First",
    title: "A field built on independent providers and close collaboration.",
    paragraphs: [
      "Dental healthcare is delivered largely by independent clinics. General dentists, specialists and laboratories depend on one another every day, yet the connections between them are often informal.",
      "That makes dental care a natural starting point for AVENOR: a focused setting in which better discovery, referral and coordination could make a meaningful difference for patients and professionals alike.",
      "AVENOR Dental is the proposed first division in a wider network that also includes Exchange, Academy, Connect and Health, supported by shared infrastructure.",
    ],
  },
  capabilitiesHeading: {
    eyebrow: "Planned Capabilities",
    title: "What AVENOR Dental is being designed to offer.",
  },
  capabilities: [
    {
      icon: Search,
      title: "Dental Provider Discovery",
      description: "Helping patients find dental clinics and practitioners suited to their needs.",
      status: "In development",
    },
    {
      icon: CalendarCheck,
      title: "Appointments",
      description: "A simpler way for patients to request appointments with participating clinics.",
      status: "Planned",
    },
    {
      icon: Workflow,
      title: "Specialist Referrals",
      description:
        "Structured referrals between general dentists and specialists, with the right information attached.",
      status: "Planned",
    },
    {
      icon: FlaskConical,
      title: "Laboratory Coordination",
      description: "Clearer communication between clinics and the dental laboratories they work with.",
      status: "Planned",
    },
  ] satisfies Feature[],
  audiences: [
    {
      title: "For dental clinics",
      points: [
        "Be more visible to patients seeking dental care",
        "Refer to specialists with less administration",
        "Coordinate cases with laboratory partners",
        "Help shape the service as an early participant",
      ],
    },
    {
      title: "For dental patients",
      points: [
        "Find a suitable dental provider with confidence",
        "Request appointments more simply",
        "A smoother route to specialist care when needed",
        "Continuity between the professionals involved",
      ],
    },
  ],
  note: "AVENOR Dental is in development and is not yet available to patients or clinics. AVENOR does not provide dental or medical treatment or advice.",
  cta: {
    eyebrow: "AVENOR Dental",
    title: "Help shape AVENOR Dental.",
    description:
      "We would like to hear from dental clinics, specialists and laboratories interested in the future of connected dental care.",
    primary: { label: "Become a Healthcare Partner", to: "/partnerships" },
    secondary: { label: "Contact Our Team", to: "/contact" },
  } as const,
};

export const providers = {
  hero: {
    eyebrow: "For Healthcare Providers",
    title: "Independent in practice. Connected in care.",
    description:
      "AVENOR is being developed to help independent healthcare providers be discovered by patients, collaborate with colleagues and coordinate referrals, without giving up their independence.",
  },
  benefitsHeading: {
    eyebrow: "The Provider Vision",
    title: "What AVENOR aims to offer providers.",
  },
  benefits: [
    {
      icon: Eye,
      title: "Digital Visibility",
      description: "A professional presence within a trusted healthcare network.",
    },
    {
      icon: UserRoundCheck,
      title: "Patient Discovery",
      description: "Helping patients who need your expertise to find you.",
    },
    {
      icon: UsersRound,
      title: "Professional Collaboration",
      description: "Connecting with colleagues, specialists and laboratories.",
    },
    {
      icon: Workflow,
      title: "Referral Coordination",
      description: "Structured referrals that keep everyone informed.",
    },
    {
      icon: Puzzle,
      title: "Future Network Integrations",
      description: "A framework intended to work alongside the systems you already use.",
    },
  ] satisfies Feature[],
  principles: {
    eyebrow: "Our Commitments",
    title: "Designed with providers, not around them.",
    paragraphs: [
      "AVENOR's role is to connect, not to replace. Clinical decisions, patient relationships and professional identity remain with the provider.",
    ],
    points: [
      "Your practice remains independent",
      "Clinical judgement stays with clinicians",
      "Provider input shapes what we build",
      "Clear information about what is available and what is planned",
    ],
  },
  cta: {
    eyebrow: "Provider Partnerships",
    title: "Join the conversation early.",
    description:
      "We are speaking with providers who want to help define how a connected healthcare network should work.",
    primary: { label: "Explore Provider Partnerships", to: "/partnerships" },
    secondary: { label: "Contact Our Team", to: "/contact" },
  } as const,
};

export const patients = {
  hero: {
    eyebrow: "For Patients",
    title: "Finding the right care should be simpler.",
    description:
      "AVENOR is developing technology intended to help patients discover appropriate healthcare providers and experience better-connected care.",
  },
  aimsHeading: {
    eyebrow: "What We Are Working Towards",
    title: "A clearer path to appropriate care.",
  },
  aims: [
    {
      icon: Search,
      title: "Discover Providers",
      description: "Find healthcare providers appropriate to your needs, with clear information.",
      status: "In development",
    },
    {
      icon: MessagesSquare,
      title: "Stay Connected",
      description: "Communicate with your providers more easily before and after a visit.",
      status: "Planned",
    },
    {
      icon: RouteIcon,
      title: "Smoother Referrals",
      description: "A more coordinated route when your care involves more than one provider.",
      status: "Planned",
    },
  ] satisfies Feature[],
  principles: {
    eyebrow: "Our Principles",
    title: "Built around the patient's interests.",
    items: [
      {
        icon: Compass,
        title: "Your choice",
        description: "You decide which provider is right for you. AVENOR is intended to inform that choice, not make it.",
      },
      {
        icon: Lock,
        title: "Your privacy",
        description: "Health information is sensitive. Privacy and security are being treated as foundations, not features.",
      },
      {
        icon: HeartHandshake,
        title: "Your care",
        description: "Care is always provided by independent, qualified healthcare professionals, never by AVENOR.",
      },
    ],
  },
  note: "AVENOR's patient services are in development and are not yet available. AVENOR does not provide medical advice, diagnosis or treatment. If you need medical help, please contact a qualified healthcare professional or your local emergency services.",
  cta: {
    eyebrow: "Stay Informed",
    title: "Interested in what AVENOR is building?",
    description: "Get in touch with our team to learn more about our plans for patients.",
    primary: { label: "Contact Our Team", to: "/contact" },
    secondary: { label: "About AVENOR", to: "/about" },
  } as const,
};

export const partnerships = {
  hero: {
    eyebrow: "Partnerships",
    title: "Building a Global Network Through Strategic Partnerships.",
    description:
      "AVENOR believes meaningful healthcare connectivity requires collaboration across institutions, disciplines and technology providers. We are seeking partners committed to improving healthcare access, professional collaboration and coordinated service delivery.",
  },
  whoHeading: {
    eyebrow: "Partner Categories",
    title: "Organisations shaping the future of care.",
    note: "These categories describe the organisations AVENOR is interested in speaking with. Juvetech Media is AVENOR's technology partner; all other categories describe partner interests, not confirmed partnerships.",
  },
  who: [
    {
      icon: Stethoscope,
      title: "Independent Healthcare Providers",
      description:
        "Practitioners and independent clinics interested in connected care and collaboration.",
    },
    {
      icon: Hospital,
      title: "Hospitals and Healthcare Groups",
      description:
        "Institutions exploring stronger links with community providers and specialist services.",
    },
    {
      icon: UserRoundCheck,
      title: "Specialist Practitioners",
      description:
        "Qualified specialists interested in professional collaboration and coordinated referrals.",
    },
    {
      icon: FlaskConical,
      title: "Laboratories and Diagnostic Facilities",
      description: "Organisations interested in better coordination with the providers they serve.",
    },
    {
      icon: School,
      title: "Universities and Academic Institutions",
      description:
        "Academic partners interested in professional education, research and knowledge exchange.",
    },
    {
      icon: Puzzle,
      title: "Healthcare Technology Companies",
      description:
        "Technology organisations exploring responsible integrations and connected services.",
    },
    {
      icon: Building2,
      title: "Insurers and Corporate Healthcare Providers",
      description:
        "Organisations interested in improved healthcare connectivity and coordinated services.",
    },
    {
      icon: Handshake,
      title: "Professional Associations and Institutions",
      description:
        "Professional bodies and institutions that share a commitment to advancing healthcare collaboration.",
    },
  ] satisfies Feature[],
  formsHeading: {
    eyebrow: "Ways to Work Together",
    title: "What a partnership could involve.",
  },
  forms: [
    {
      icon: Lightbulb,
      title: "Early Input",
      description:
        "Share your perspective on the problems worth solving and how the network should work.",
    },
    {
      icon: ClipboardList,
      title: "Pilot Participation",
      description: "Take part in early evaluations of planned services as they become ready.",
    },
    {
      icon: Network,
      title: "Technology Integration",
      description:
        "Explore how existing healthcare systems could connect with the AVENOR framework.",
    },
    {
      icon: Handshake,
      title: "Strategic Collaboration",
      description: "Discuss longer-term collaboration on connected healthcare.",
    },
  ] satisfies Feature[],
  process: {
    eyebrow: "How It Starts",
    title: "A straightforward first conversation.",
    steps: [
      {
        title: "Introduce yourself",
        text: "Tell us about your organisation and what interests you.",
      },
      {
        title: "Explore the fit",
        text: "We discuss your priorities and where AVENOR's plans may align.",
      },
      {
        title: "Define next steps",
        text: "Together we agree whether and how to take things forward.",
      },
    ],
  },
  cta: {
    eyebrow: "Get in Touch",
    title: "Build a more connected healthcare future with us.",
    description:
      "Tell us about your organisation and the area where you see potential for collaboration.",
    primary: { label: "Send a Partnership Enquiry", to: "/partnerships", hash: "enquiry" },
  } as const,
};
