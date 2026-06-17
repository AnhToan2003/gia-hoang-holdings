// JSON-LD structured data builders — extended per domain in Phase 4

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Gia Nguyen Holdings",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  };
}

export function buildWebPageSchema(title: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
  };
}
