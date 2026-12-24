import {
  Activity,
  BookOpenCheck,
  Building2,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Hospital,
  MessagesSquare,
  Microscope,
  Network,
  School,
  Share2,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  Workflow,
} from "lucide-react";

import type { Feature } from "@/components/site/blocks";
import type { NavLink } from "./site";

export const divisions: (Feature & { link: NavLink })[] = [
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
    icon: Activity,
    title: "AVENOR Health",
    description:
      "A long-term vision for extending the AVENOR network across additional healthcare specialties and disciplines.",
    status: "Planned",
    link: { label: "Explore Our Vision", to: "/health" },
  },
];

export const academy = {
  hero: {
    eyebrow: "AVENOR Academy",
    title: "Knowledge Connects Healthcare.",
    description:
      "Advancing healthcare through specialist-led education, professional mentorship and collaborative clinical learning.",
  },
  introduction: {
    eyebrow: "Learning Without Boundaries",
    title: "Bringing Expertise Closer to Every Provider",
    paragraphs: [
      "Specialist knowledge should not be limited by geography or institutional boundaries. Independent providers and smaller healthcare institutions can benefit from practical access to experienced specialists and educators.",
      "AVENOR Academy is the professional education, mentorship and knowledge-sharing division of the AVENOR ecosystem. Its future programmes are intended to connect healthcare professionals through virtual learning, moderated discussions and academic collaboration.",
    ],
  },
  programmes: [
    {
      icon: CalendarDays,
      title: "Academy Live",
      description: "Specialist-led virtual educational sessions for healthcare professionals.",
      points: [
        "Educational events and virtual sessions",
        "Speaker profiles and event registration",
        "Attendance records and authorised recordings",
      ],
      status: "Planned",
    },
    {
      icon: MessagesSquare,
      title: "Academy Case Forum",
      description:
        "Moderated professional discussions of appropriately de-identified clinical cases.",
      points: [
        "Structured case discussions",
        "Specialist moderation and educational summaries",
        "Follow-up learning resources",
      ],
      status: "Planned",
    },
    {
      icon: HeartHandshake,
      title: "Academy Mentorship",
      description: "Professional mentorship connecting practitioners with experienced clinicians.",
      points: [
        "Mentor profiles and applications",
        "Scheduled mentoring sessions",
        "Professional development pathways",
      ],
      status: "Planned",
    },
    {
      icon: BookOpenCheck,
      title: "Academy CPD",
      description: "Continuing professional development opportunities and learning resources.",
      points: [
        "Course listings and educational events",
        "Attendance tracking",
        "Certificates only where authorised",
      ],
      status: "Planned",
    },
    {
      icon: Microscope,
      title: "Academy Research",
      description: "Academic collaboration and responsible knowledge dissemination.",
      points: [
        "Research and institutional partnerships",
        "Academic events and project profiles",
        "Publication highlights",
      ],
      status: "Planned",
    },
  ] satisfies Feature[],
  benefits: [
    {
      icon: Stethoscope,
      title: "Healthcare Professionals",
      description:
        "Specialist knowledge, peer learning, mentorship, professional development and research collaboration.",
    },
    {
      icon: Hospital,
      title: "Healthcare Institutions",
      description:
        "Staff development, specialist engagement, academic partnerships and collaborative learning.",
    },
    {
      icon: School,
      title: "Specialists and Educators",
      description:
        "Wider professional reach, teaching and mentorship opportunities, and research collaboration.",
    },
  ] satisfies Feature[],
  cta: {
    eyebrow: "AVENOR Academy",
    title: "Share Knowledge. Strengthen Healthcare.",
    description:
      "We are building an international learning network that brings healthcare professionals, specialists and academic institutions together.",
    primary: { label: "Partner With AVENOR Academy", to: "/partnerships" },
  } as const,
};

export const exchange = {
  hero: {
    eyebrow: "AVENOR Exchange",
    title: "The Right Expertise. The Right Facility. The Right Connection.",
    description:
      "A connected healthcare exchange for referrals, specialist collaboration and coordinated clinical capacity.",
  },
  introduction: {
    eyebrow: "Beyond Individual Facilities",
    title: "Connecting Healthcare Beyond Individual Facilities",
    paragraphs: [
      "No healthcare facility can provide every service. Some have clinical requirements that other qualified providers or facilities may be able to meet.",
      "AVENOR Exchange is designed to help connect providers through coordinated workflows. Receiving providers remain responsible for their independent clinical assessment and treatment.",
    ],
  },
  referralSteps: [
    "Identify clinical need",
    "Create referral",
    "Identify suitable providers",
    "Receiving provider reviews",
    "Accept, decline or request clarification",
    "Coordinate patient arrangements",
    "Record referral outcome",
    "Return appropriate feedback",
  ],
  matchingCriteria: [
    "Specialty and subspecialty",
    "Verified professional credentials and scope of practice",
    "Clinical suitability as the priority",
    "Location and facility capabilities",
    "Equipment and service availability",
    "Patient choice",
  ],
  capacitySteps: [
    "Providers register their capabilities",
    "Facilities indicate available capacity",
    "A provider identifies a clinical requirement",
    "Suitable providers or facilities are identified",
    "Receiving providers review requests",
    "Providers coordinate services",
    "The process is tracked to completion",
  ],
  examples: [
    "Dental specialist referrals",
    "Laboratory services",
    "Diagnostic imaging",
    "Specialist clinical sessions",
    "Hospital specialist collaboration",
  ],
  collaboration: [
    "Secure professional communication",
    "Referral clarification and updates",
    "Specialist and laboratory coordination",
    "Facility and institutional collaboration",
  ],
  audiences: [
    {
      icon: Building2,
      title: "Independent Clinics",
      description:
        "A proposed route to suitable specialist expertise, facilities and coordinated referrals.",
    },
    {
      icon: Stethoscope,
      title: "Specialists",
      description:
        "Clearer connections with referring providers and appropriately scoped clinical requests.",
    },
    {
      icon: Hospital,
      title: "Hospitals and Facilities",
      description:
        "An opportunity to coordinate services and make available clinical capacity more visible.",
    },
    {
      icon: UsersRound,
      title: "Patients",
      description:
        "A more coordinated journey while retaining informed choice and care from qualified professionals.",
    },
  ] satisfies Feature[],
  cta: {
    eyebrow: "AVENOR Exchange",
    title: "A More Connected Way to Deliver Healthcare.",
    description:
      "Join a network being designed to connect clinical needs with the expertise, facilities and capacity required to meet them.",
    primary: { label: "Join the Provider Network", to: "/partnerships" },
  } as const,
};

export const infrastructure = {
  hero: {
    eyebrow: "Shared Network Infrastructure",
    title: "The Infrastructure Behind Connected Healthcare.",
    description:
      "One integrated foundation being designed to connect healthcare providers, services, systems and expertise.",
  },
  introduction:
    "AVENOR Network Infrastructure is the shared technology and operating foundation intended to support the five healthcare network services. It brings together integration, standards, operations and intelligence as part of AVENOR's broader proposed corporate portfolio.",
  capabilities: [
    {
      id: "integration",
      icon: Network,
      title: "AVENOR Integration",
      description: "Connecting healthcare systems and services through appropriate integrations.",
      points: [
        "Practice management and laboratory integrations",
        "Hospital and diagnostic systems",
        "Secure APIs and appropriate healthcare data exchange",
      ],
    },
    {
      id: "standards",
      icon: ShieldCheck,
      title: "AVENOR Standards",
      description: "Establishing intended trust and consistency across network participation.",
      points: [
        "Provider, registration and facility verification",
        "Profiles and scope-of-practice information",
        "Participation, service and governance standards",
      ],
    },
    {
      id: "operations",
      icon: Workflow,
      title: "AVENOR Operations",
      description: "Coordinating future network activities and partner support.",
      points: [
        "Provider onboarding and network support",
        "Referral coordination and issue escalation",
        "Partner management and operational reporting",
      ],
    },
    {
      id: "intelligence",
      icon: Activity,
      title: "AVENOR Intelligence",
      description: "Turning appropriate network activity into useful operational insight.",
      points: [
        "Provider capacity and service demand visibility",
        "Referral and appointment utilisation reporting",
        "Geographic coverage insights and forecasting",
      ],
    },
  ] satisfies (Feature & { id: string })[],
  foundations: [
    "Secure digital platform",
    "Identity and access management",
    "Data governance",
    "APIs",
    "Network services",
  ],
  cta: {
    eyebrow: "Strategic Partnerships",
    title: "Connecting the Systems That Connect Healthcare.",
    description:
      "We work with healthcare institutions and technology partners to build a more connected and coordinated healthcare environment.",
    primary: { label: "Explore Strategic Partnerships", to: "/partnerships" },
  } as const,
};

export const connect = {
  hero: {
    eyebrow: "AVENOR Connect",
    title: "Better Connections. More Continuous Care.",
    description:
      "AVENOR Connect is planned to support communication and continuity between patients, providers and healthcare services.",
  },
  purpose: [
    "AVENOR Connect is the patient-provider communication division within one wider healthcare network. It is intended to support clearer connections before and after a visit while keeping care decisions with qualified professionals.",
    "Future capabilities may include appointment requests, reminders and secure communication. No clinical messaging or patient-record exchange is available through this corporate website.",
  ],
  capabilities: [
    {
      icon: MessagesSquare,
      title: "Patient-provider communication",
      description:
        "A future channel for appropriate communication between patients and their chosen providers.",
    },
    {
      icon: CalendarDays,
      title: "Care coordination",
      description: "Tools intended to support appointment requests, reminders and continuity.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy by design",
      description:
        "Future services will require appropriate access controls, consent and governance.",
    },
  ] satisfies Feature[],
  cta: {
    eyebrow: "AVENOR Connect",
    title: "Help shape more connected care.",
    description:
      "We welcome conversations with providers and institutions interested in responsible patient-provider connectivity.",
    primary: { label: "Explore Partnerships", to: "/partnerships" },
  } as const,
};

export const health = {
  hero: {
    eyebrow: "AVENOR Health",
    title: "A Connected Future Across Healthcare.",
    description:
      "AVENOR Health represents the long-term ambition to extend the network into additional healthcare specialties and disciplines.",
  },
  purpose: [
    "AVENOR Health is the multidisciplinary expansion division of the proposed ecosystem. It is intended to build on the connections and shared infrastructure developed through the initial healthcare vertical.",
    "Any future expansion will depend on provider collaboration, appropriate governance and the needs of each specialty. AVENOR Health is a vision, not a currently available clinical service.",
  ],
  principles: [
    "Extend the network in dialogue with qualified professionals",
    "Respect the distinct requirements of each specialty",
    "Keep providers independent and clinical decisions with clinicians",
    "Build on shared infrastructure, standards and responsible governance",
  ],
  cta: {
    eyebrow: "Long-Term Vision",
    title: "Help inform the future of connected healthcare.",
    description:
      "Share your perspective on how a trusted healthcare network could support your specialty or institution.",
    primary: { label: "Start a Conversation", to: "/partnerships" },
  } as const,
};
