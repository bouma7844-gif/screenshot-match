import { z } from "zod";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const partnershipSchema = z.object({
  organisation: z.string().trim().min(1, "Enter your organisation name").max(150),
  contactName: z.string().trim().min(1, "Enter your name").max(100),
  email: z.email("Enter a valid professional email address").max(255),
  organisationType: z.string().min(1, "Choose an organisation type"),
  country: z.string().trim().min(1, "Enter your country").max(100),
  area: z.string().min(1, "Choose an area of interest"),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
});

type FieldName = keyof z.infer<typeof partnershipSchema>;
type FieldErrors = Partial<Record<FieldName, string>>;

const organisationTypes = [
  "Independent healthcare provider",
  "Hospital or healthcare group",
  "Specialist practitioner",
  "Laboratory or diagnostic facility",
  "University or academic institution",
  "Healthcare technology company",
  "Insurer or corporate healthcare provider",
  "Professional association or institution",
  "Other",
];

const areasOfInterest = [
  "AVENOR Dental",
  "AVENOR Exchange",
  "AVENOR Academy",
  "AVENOR Connect",
  "AVENOR Health",
  "Network Infrastructure",
  "Strategic Collaboration",
  "Other",
];

export function PartnershipForm() {
  const [organisationType, setOrganisationType] = useState("");
  const [area, setArea] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = partnershipSchema.safeParse({
      organisation: String(data.get("organisation") ?? ""),
      contactName: String(data.get("contactName") ?? ""),
      email: String(data.get("email") ?? ""),
      organisationType,
      country: String(data.get("country") ?? ""),
      area,
      message: String(data.get("message") ?? ""),
    });

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          field in partnershipSchema.shape &&
          !nextErrors[field as FieldName]
        ) {
          nextErrors[field as FieldName] = issue.message;
        }
      }
      setErrors(nextErrors);
      setNotice("");
      return;
    }

    setErrors({});
    setNotice(
      "Your details pass browser validation, but secure online delivery is not configured. Nothing was sent or stored. Please do not include patient or medical information.",
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="organisation" label="Organisation name" error={errors.organisation}>
          <Input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            maxLength={150}
            required
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? "organisation-error" : undefined}
          />
        </Field>
        <Field id="contactName" label="Contact person's name" error={errors.contactName}>
          <Input
            id="contactName"
            name="contactName"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? "contactName-error" : undefined}
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="partnershipEmail" label="Professional email" error={errors.email}>
          <Input
            id="partnershipEmail"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "partnershipEmail-error" : undefined}
          />
        </Field>
        <Field id="country" label="Country" error={errors.country}>
          <Input
            id="country"
            name="country"
            autoComplete="country-name"
            maxLength={100}
            required
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="organisationType" label="Organisation type" error={errors.organisationType}>
          <Select value={organisationType} onValueChange={setOrganisationType}>
            <SelectTrigger
              id="organisationType"
              aria-invalid={Boolean(errors.organisationType)}
              aria-describedby={errors.organisationType ? "organisationType-error" : undefined}
            >
              <SelectValue placeholder="Choose an organisation type" />
            </SelectTrigger>
            <SelectContent>
              {organisationTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="area" label="Area of interest" error={errors.area}>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger
              id="area"
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? "area-error" : undefined}
            >
              <SelectValue placeholder="Choose an area of interest" />
            </SelectTrigger>
            <SelectContent>
              {areasOfInterest.map((interest) => (
                <SelectItem key={interest} value={interest}>
                  {interest}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field id="partnershipMessage" label="Message" error={errors.message}>
        <Textarea
          id="partnershipMessage"
          name="message"
          rows={6}
          maxLength={2000}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "partnershipMessage-error" : "partnership-privacy-note"
          }
        />
      </Field>
      <p id="partnership-privacy-note" className="text-sm leading-relaxed text-muted-foreground">
        Do not include patient details or medical information. This form currently validates in your
        browser only; it does not transmit or store your enquiry.
      </p>
      <Button type="submit" size="xl" variant="teal">
        Validate Partnership Enquiry
      </Button>
      {notice ? (
        <p
          role="status"
          className="rounded-md border-l-2 border-gold bg-surface px-5 py-4 text-sm leading-relaxed"
        >
          {notice}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
