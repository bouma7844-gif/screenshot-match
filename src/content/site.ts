/**
 * Site-wide content: brand text, navigation and footer.
 * Edit this file to change the company name, tagline, menu items or contact address.
 */

/** Every page address on the website. Add a new address here when you add a page. */
export type RoutePath =
  | "/"
  | "/about"
  | "/network"
  | "/infrastructure"
  | "/solutions"
  | "/research"
  | "/dental"
  | "/exchange"
  | "/academy"
  | "/connect"
  | "/health"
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
  descriptor: "Global Healthcare Technology & Innovation",
  tagline: "Healthcare, Without Boundaries.",
  supportingStatement: "Connecting healthcare. Advancing science. Building the future of medicine.",
  description:
    "AVENOR is a healthcare technology and innovation company developing digital infrastructure, healthcare collaboration systems and technology-enabled solutions, with a long-term ambition across life sciences, diagnostics, medical technology, education and research.",
  /** Address the contact form writes to. Replace with the real company address. */
  contactEmail: "contact@avenor.example",
  legalNotice:
    "AVENOR is a proposed corporate brand and is currently subject to legal name and trademark clearance. The services described on this website are planned or in development and are not currently available.",
};

export const hasConfiguredContactEmail = !site.contactEmail.endsWith(".example");

export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About AVENOR",
    to: "/about",
    children: [
      { label: "Our Story", to: "/about", hash: "our-story" },
      { label: "Our Vision", to: "/about", hash: "vision" },
      { label: "Corporate Direction", to: "/about", hash: "corporate-direction" },
      { label: "Leadership and Governance", to: "/about", hash: "governance" },
    ],
  },
  {
    label: "Our Network",
    to: "/network",
    children: [
      { label: "AVENOR Dental", to: "/dental", description: "The initial healthcare vertical" },
      { label: "AVENOR Exchange", to: "/exchange", description: "Referrals and capacity exchange" },
      { label: "AVENOR Connect", to: "/connect", description: "Patient-provider communication" },
      { label: "AVENOR Health", to: "/health", description: "Future multidisciplinary expansion" },
    ],
  },
  {
    label: "Our Technology",
    to: "/solutions",
    children: [
      { label: "Technology Solutions", to: "/solutions" },
      { label: "Digital Infrastructure", to: "/infrastructure" },
      { label: "System Integration", to: "/infrastructure", hash: "integration" },
      { label: "Network Standards", to: "/infrastructure", hash: "standards" },
    ],
  },
  {
    label: "Research & Innovation",
    to: "/research",
    children: [
      { label: "Research Overview", to: "/research" },
      { label: "Life Sciences", to: "/research", hash: "life-sciences" },
      { label: "Biotechnology", to: "/research", hash: "biotechnology" },
      { label: "Medical Technology", to: "/research", hash: "medical-technology" },
      { label: "Diagnostics", to: "/research", hash: "diagnostics" },
      { label: "Research Projects", to: "/research", hash: "projects" },
      { label: "Innovation Portfolio", to: "/research", hash: "innovation" },
    ],
  },
  { label: "AVENOR Academy", to: "/academy" },
  { label: "Partnerships", to: "/partnerships" },
];

export const headerCta: NavLink = { label: "Contact Us", to: "/contact" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About AVENOR", to: "/about" },
      { label: "Our Network", to: "/network" },
      { label: "Corporate Direction", to: "/about", hash: "corporate-direction" },
      { label: "Partnerships", to: "/partnerships" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Our Network",
    links: [
      { label: "Network Overview", to: "/network" },
      { label: "AVENOR Dental", to: "/dental" },
      { label: "AVENOR Exchange", to: "/exchange" },
      { label: "AVENOR Connect", to: "/connect" },
      { label: "AVENOR Health", to: "/health" },
    ],
  },
  {
    title: "Technology & Research",
    links: [
      { label: "Technology Solutions", to: "/solutions" },
      { label: "Network Infrastructure", to: "/infrastructure" },
      { label: "Research & Innovation", to: "/research" },
      { label: "Medical Technology", to: "/research", hash: "medical-technology" },
      { label: "AVENOR Diagnostics", to: "/research", hash: "diagnostics" },
    ],
  },
  {
    title: "Academy & Legal",
    links: [
      { label: "AVENOR Academy", to: "/academy" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Use", to: "/terms" },
    ],
  },
];
