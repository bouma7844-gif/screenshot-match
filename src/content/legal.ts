/**
 * Privacy Policy and Terms of Use text.
 * This is general starter wording and must be reviewed by a qualified legal adviser
 * before the website is launched.
 */
import { hasConfiguredContactEmail, site } from "./site";

export type LegalSection = { heading: string; paragraphs: string[] };

export const lastUpdated = "December 2026";

export const privacy: LegalSection[] = [
  {
    heading: "1. About this policy",
    paragraphs: [
      "This Privacy Policy explains how information is handled when you visit the AVENOR website. AVENOR is a proposed corporate brand that is currently subject to legal name and trademark clearance.",
      "This website is informational. It does not offer patient or provider accounts, and it does not ask you for health information.",
    ],
  },
  {
    heading: "2. Information we collect",
    paragraphs: [
      "At present, the partnership and contact forms validate entries in your browser only. They do not transmit or store the details you enter. Secure online enquiry delivery is not configured.",
      "If you email us, we will receive the information you include, such as your name, organisation, email address and message.",
      "The company hosting the website may record standard technical information, such as IP address and browser type, in order to deliver and secure the website.",
    ],
  },
  {
    heading: "3. How we use information",
    paragraphs: [
      "We use information you send us only to respond to your enquiry and to discuss possible partnerships or collaboration with you.",
      "We do not sell personal information.",
    ],
  },
  {
    heading: "4. Health information",
    paragraphs: [
      "Please do not send us medical or health information. AVENOR does not provide medical advice, diagnosis or treatment, and this website is not a channel for clinical enquiries.",
    ],
  },
  {
    heading: "5. Third-party services",
    paragraphs: [
      "This website loads its typefaces from Google Fonts, which means your browser requests font files from Google's servers when you visit.",
    ],
  },
  {
    heading: "6. Your choices",
    paragraphs: [
      `You may ask us what personal information we hold about you, or ask us to correct or delete it, using our official contact details when they are published. ${hasConfiguredContactEmail ? `Our current contact address is ${site.contactEmail}.` : "A verified contact address is not currently configured."} Depending on where you live, you may have further rights under local data protection law.`,
    ],
  },
  {
    heading: "7. Changes to this policy",
    paragraphs: [
      "We may update this policy as AVENOR's services develop. The date at the top of this page shows when it was last revised.",
    ],
  },
  {
    heading: "8. Contact",
    paragraphs: [
      hasConfiguredContactEmail
        ? `Questions about this policy can be sent to ${site.contactEmail}.`
        : "Official contact details are awaiting configuration.",
    ],
  },
];

export const terms: LegalSection[] = [
  {
    heading: "1. About these terms",
    paragraphs: [
      "These Terms of Use apply to your use of the AVENOR website. By using the website you agree to them. AVENOR is a proposed corporate brand that is currently subject to legal name and trademark clearance.",
    ],
  },
  {
    heading: "2. Informational purpose",
    paragraphs: [
      "This website describes AVENOR's vision and planned services. Unless expressly stated otherwise, the services described are planned or in development and are not currently available.",
      "Nothing on this website is an offer to provide services, a commitment to deliver any feature, or a statement that AVENOR operates in any particular country.",
    ],
  },
  {
    heading: "3. No medical advice",
    paragraphs: [
      "AVENOR is a technology company. It does not provide medical or dental advice, diagnosis or treatment, and nothing on this website should be relied on as such. Always seek the advice of a qualified healthcare professional. In an emergency, contact your local emergency services.",
    ],
  },
  {
    heading: "4. Forward-looking statements",
    paragraphs: [
      "This website contains statements about AVENOR's plans and ambitions. These reflect current intentions, may change, and are not guarantees of future services, partnerships or results.",
    ],
  },
  {
    heading: "5. Intellectual property",
    paragraphs: [
      "The content of this website, including text, graphics and design, is protected by intellectual property rights. You may view and share it for personal and informational purposes, but you may not reproduce it commercially without permission.",
    ],
  },
  {
    heading: "6. Acceptable use",
    paragraphs: [
      "You agree not to misuse the website, attempt to disrupt it, or use it in any way that is unlawful.",
    ],
  },
  {
    heading: "7. Liability",
    paragraphs: [
      "The website is provided for general information on an \"as is\" basis. To the extent permitted by law, AVENOR is not liable for loss arising from reliance on its content.",
    ],
  },
  {
    heading: "8. Changes and contact",
    paragraphs: [
      `We may update these terms from time to time. ${hasConfiguredContactEmail ? `Questions can be sent to ${site.contactEmail}.` : "Official contact details are awaiting configuration."}`,
    ],
  },
];
