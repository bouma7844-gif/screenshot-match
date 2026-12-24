import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { terms } from "@/content/legal";
import { pageHead } from "@/lib/seo";

const description = "The terms that apply to your use of the AVENOR website.";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms of Use", description, "/terms"),
  component: () => <LegalPage title="Terms of Use" description={description} sections={terms} />,
});
