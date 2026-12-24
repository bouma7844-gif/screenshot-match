import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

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
import { contact } from "@/content/contact";
import { hasConfiguredContactEmail, site } from "@/content/site";
import { buildMailto, contactSchema } from "@/lib/contact";

type Errors = Partial<Record<"name" | "organisation" | "email" | "enquiry" | "message", string>>;

export function ContactForm() {
  const [enquiry, setEnquiry] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({
      name: String(data.get("name") ?? ""),
      organisation: String(data.get("organisation") ?? ""),
      email: String(data.get("email") ?? ""),
      enquiry,
      message: String(data.get("message") ?? ""),
    });

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          (field === "name" ||
            field === "organisation" ||
            field === "email" ||
            field === "enquiry" ||
            field === "message") &&
          !next[field]
        ) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      setOpened(false);
      return;
    }

    setErrors({});
    setOpened(true);
    if (!hasConfiguredContactEmail) return;
    window.location.href = buildMailto(site.contactEmail, result.data);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <Input id="name" name="name" autoComplete="name" maxLength={100} className="h-11" />
        </Field>
        <Field id="organisation" label="Organisation (optional)" error={errors.organisation}>
          <Input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            maxLength={150}
            className="h-11"
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="email" label="Email address" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            className="h-11"
          />
        </Field>
        <Field id="enquiry" label="Enquiry type" error={errors.enquiry}>
          <Select value={enquiry} onValueChange={setEnquiry}>
            <SelectTrigger id="enquiry" className="h-11">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {contact.enquiryTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field id="message" label="Message" error={errors.message}>
        <Textarea id="message" name="message" rows={6} maxLength={2000} />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="xl" variant="teal">
          <Mail aria-hidden="true" />
          {hasConfiguredContactEmail ? "Open Email to Send" : "Check Message Details"}
        </Button>
        <p className="text-sm leading-relaxed text-muted-foreground">{contact.formNote}</p>
      </div>

      {opened ? (
        <p role="status" className="rounded-md border-l-2 border-teal bg-surface px-5 py-4 text-sm">
          {hasConfiguredContactEmail ? (
            <>
              Your email application should now be open with your message. If nothing happened,
              please write to{" "}
              <a className="font-semibold text-teal underline" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
              .
            </>
          ) : (
            "Your message is valid, but secure delivery and a verified contact address are not configured. Nothing was sent or stored."
          )}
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
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </Label>
      {children}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
