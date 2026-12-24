/**
 * Site-wide content: brand text, navigation and footer.
 * Edit this file to change the company name, tagline, menu items or contact address.
 */

/** Every page address on the website. Add a new address here when you add a page. */
export type RoutePath =
  | "/"
  | "/about"
  | "/network"
  | "/solutions"
  | "/dental"
  | "/providers"
  | "/patients"
  | "/partnerships"
  | "/contact"
  | "/privacy"
  | "/terms";

export type NavLink = {
  label: string;
  to: RoutePath;
  /** Optional section anchor on the target page, e.g. "connect" for /solutions#connect. */
  hash?: string;
  description?: string;
};

export type NavItem = NavLink & { children?: NavLink[] };

export const site = {
  name: "AVENOR",
  descriptor: "Global Healthcare Network",
  tagline: "Healthcare, Without Boundaries.",
  supportingStatement: "Connecting patients. Empowering providers. Advancing care.",
  description:
    "AVENOR is a healthcare technology company developing a connected ecosystem that helps patients discover healthcare providers and enables independent providers to collaborate and coordinate care.",
  /** Address the contact form writes to. Replace with the real company address. */
  contactEmail: "contact@avenor.example",
  legalNotice:
    "AVENOR is a proposed corporate brand and is currently subject to legal name and trademark clearance. The services described on this website are planned or in development and are not currently available.",
};

export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Network", to: "/network" },
  {
    label: "Solutions",
    to: "/solutions",
    children: [
      {
        label: "Solutions Overview",
        to: "/solutions",
        description: "The planned AVENOR technology roadmap",
      },
      {
        label: "For Healthcare Providers",
        to: "/providers",
        description: "Visibility, collaboration and referrals",
      },
      {
        label: "For Patients",
        to: "/patients",
        description: "Discovering appropriate care",
      },
      {
        label: "AVENOR Connect",
        to: "/solutions",
        hash: "connect",
        description: "Patient-provider connectivity",
      },
      {
        label: "AVENOR Exchange",
        to: "/solutions",
        hash: "exchange",
        description: "Provider collaboration and referrals",
      },
    ],
  },
  { label: "AVENOR Dental", to: "/dental" },
  { label: "Partnerships", to: "/partnerships" },
];

export const headerCta: NavLink = { label: "Contact Us", to: "/contact" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About AVENOR", to: "/about" },
      { label: "Our Network", to: "/network" },
      { label: "Partnerships", to: "/partnerships" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions Overview", to: "/solutions" },
      { label: "AVENOR Dental", to: "/dental" },
      { label: "AVENOR Connect", to: "/solutions", hash: "connect" },
      { label: "AVENOR Exchange", to: "/solutions", hash: "exchange" },
    ],
  },
  {
    title: "Audiences",
    links: [
      { label: "For Healthcare Providers", to: "/providers" },
      { label: "For Patients", to: "/patients" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Use", to: "/terms" },
    ],
  },
];
