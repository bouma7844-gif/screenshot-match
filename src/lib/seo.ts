/** Builds the <head> tags (title, description, share-card tags) for a page. */
export const canonicalOrigin = "https://avenor-gules-mu.vercel.app";

export function pageHead(title: string, description: string, pathname?: string) {
  const fullTitle = `${title} | AVENOR`;
  const canonicalUrl = pathname ? new URL(pathname, canonicalOrigin).toString() : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(canonicalUrl
        ? [
            { property: "og:url", content: canonicalUrl },
            { tagName: "link" as const, rel: "canonical", href: canonicalUrl },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
