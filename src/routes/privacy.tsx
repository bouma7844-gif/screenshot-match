import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { privacy } from "@/content/legal";
import { pageHead } from "@/lib/seo";

const description = "How information is handled when you visit the AVENOR website.";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", description, "/privacy"),
  component: () => <LegalPage title="Privacy Policy" description={description} sections={privacy} />,
});
