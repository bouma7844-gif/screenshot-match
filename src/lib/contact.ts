import { z } from "zod";

/** Validation rules for the contact form. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  organisation: z.string().trim().max(150, "Organisation is too long"),
  email: z.email("Please enter a valid email address").max(255),
  enquiry: z.string().min(1, "Please choose an enquiry type"),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message")
    .max(2000, "Message must be under 2,000 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** Builds the mailto link that opens the visitor's email application. */
export function buildMailto(to: string, values: ContactValues) {
  const subject = `${values.enquiry} enquiry from ${values.name}`;
  const body = [
    values.message,
    "",
    `Name: ${values.name}`,
    values.organisation ? `Organisation: ${values.organisation}` : null,
    `Email: ${values.email}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
