/** About AVENOR page content. */
import { Accessibility, Award, Link2, Scale, ShieldCheck } from "lucide-react";

export const about = {
  hero: {
    eyebrow: "About AVENOR",
    title: "Building the infrastructure for connected healthcare.",
    description:
      "AVENOR is a healthcare technology company developing digital infrastructure to connect patients, independent healthcare providers, dental clinics, hospitals, specialists and laboratories.",
  },
  intro: {
    eyebrow: "Who We Are",
    title: "A healthcare technology company with a long-term view.",
    paragraphs: [
      "Healthcare is delivered by many independent people and organisations. Patients often have to find their own way between them, and providers frequently work without simple ways to collaborate beyond their own walls.",
      "AVENOR is being developed to help close those gaps. Our aim is a connected ecosystem in which patients can discover appropriate providers, and providers can collaborate and coordinate care while remaining independent.",
      "We are at an early stage. The services described on this website are planned or in development, and we intend to build them carefully, in dialogue with the healthcare professionals they are meant to serve.",
    ],
  },
  vision: {
    title: "Our Vision",
    text: "To become a trusted global network through which healthcare providers and patients can connect without geographical barriers.",
  },
  mission: {
    title: "Our Mission",
    text: "To make healthcare more accessible by connecting patients with qualified providers, enabling professional collaboration and improving the coordination of care.",
  },
  values: {
    eyebrow: "Our Values",
    title: "The principles that guide what we build.",
    items: [
      {
        icon: ShieldCheck,
        title: "Trust",
        description:
          "Healthcare depends on confidence. We intend to earn it through transparency about what we are and what we are not.",
      },
      {
        icon: Link2,
        title: "Connectivity",
        description:
          "We believe better connections between people and organisations lead to better healthcare experiences.",
      },
      {
        icon: Award,
        title: "Excellence",
        description:
          "We hold our technology and our conduct to the standards expected of a serious healthcare partner.",
      },
      {
        icon: Accessibility,
        title: "Accessibility",
        description:
          "Finding and reaching appropriate care should be simpler, wherever a patient happens to be.",
      },
      {
        icon: Scale,
        title: "Integrity",
        description:
          "We describe our plans honestly and distinguish clearly between what exists today and what is still ahead.",
      },
    ],
  },
  ambition: {
    eyebrow: "Our Long-Term Ambition",
    title: "Healthcare connectivity infrastructure, built one specialty at a time.",
    paragraphs: [
      "Our intention is to build healthcare connectivity infrastructure: the shared digital foundations that allow patients and independent providers to find one another and work together.",
      "We plan to begin with dental healthcare, a field built on independent clinics, specialist referrals and close collaboration with laboratories. What we learn there is intended to shape a framework that can extend into other specialties over time.",
    ],
    stages: [
      {
        label: "Starting point",
        title: "Dental healthcare",
        text: "Provider discovery, appointments and specialist referrals through AVENOR Dental.",
        status: "In development",
      },
      {
        label: "Next",
        title: "Collaboration and connectivity",
        text: "AVENOR Exchange and AVENOR Connect, supporting provider collaboration and patient communication.",
        status: "Planned",
      },
      {
        label: "Over time",
        title: "Additional specialties",
        text: "AVENOR Health, a future framework for expansion beyond dental healthcare.",
        status: "Future",
      },
    ] as const,
  },
};
