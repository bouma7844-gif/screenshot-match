/** Our Network page content. */
import { Cpu, FlaskConical, Hospital, Stethoscope, Syringe, UsersRound } from "lucide-react";

export const network = {
  hero: {
    eyebrow: "Our Network",
    title: "A proposed network connecting everyone involved in care.",
    description:
      "AVENOR is designing a connected ecosystem in which patients, clinics, hospitals, specialists, laboratories and technology partners could find one another and work together more easily.",
  },
  overview: {
    eyebrow: "How It Fits Together",
    title: "One connected ecosystem, many independent participants.",
    paragraphs: [
      "The proposed AVENOR network places shared digital infrastructure at the centre. Each participant remains independent; the network is intended to make the connections between them simpler and more reliable.",
    ],
    note: "The network described here is a proposal under development. AVENOR has not announced any partnerships, and no organisation is represented as a current member.",
  },
  participantsHeading: {
    eyebrow: "Participants",
    title: "How each participant could benefit.",
  },
  participants: [
    {
      icon: UsersRound,
      title: "Patients",
      summary:
        "People looking for appropriate care, who today often navigate between providers on their own.",
      benefits: [
        "Discover appropriate healthcare providers more easily",
        "Clearer routes to specialist care when it is needed",
        "More joined-up experiences between providers",
      ],
    },
    {
      icon: Syringe,
      title: "Dental Clinics",
      summary:
        "Independent dental practices, the proposed starting point for the AVENOR network.",
      benefits: [
        "Greater digital visibility to patients seeking care",
        "Simpler specialist referrals and follow-up",
        "Closer coordination with dental laboratories",
      ],
    },
    {
      icon: Hospital,
      title: "Hospitals",
      summary:
        "Institutions providing complex and acute care that depend on good links with community providers.",
      benefits: [
        "Clearer referral pathways from independent providers",
        "Better communication around shared patients",
        "A channel to collaborate with a wider professional community",
      ],
    },
    {
      icon: Stethoscope,
      title: "Healthcare Specialists",
      summary:
        "Clinicians with specialist expertise whose work relies on appropriate, well-prepared referrals.",
      benefits: [
        "Visibility to referring providers and to patients",
        "Structured, better-informed referrals",
        "Opportunities for professional collaboration",
      ],
    },
    {
      icon: FlaskConical,
      title: "Dental Laboratories",
      summary: "Technical partners producing the restorations and appliances clinics rely on.",
      benefits: [
        "Clearer communication with the clinics they serve",
        "Better coordination of cases and timelines",
        "Visibility to clinics seeking laboratory partners",
      ],
    },
    {
      icon: Cpu,
      title: "Healthcare Technology Partners",
      summary:
        "Organisations building the systems providers already use, from practice software to diagnostics.",
      benefits: [
        "A shared framework for future integrations",
        "Reach across a connected provider community",
        "Collaboration on standards for connected care",
      ],
    },
  ],
};
