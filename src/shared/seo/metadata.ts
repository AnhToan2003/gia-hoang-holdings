import type { Metadata } from "next";
import type { Locale } from "@/src/shared/config/i18n";

interface MetadataInput {
  title: string;
  description: string;
  locale: Locale;
  slug?: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  locale,
  slug = "",
  image,
}: MetadataInput): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const canonical = `${siteUrl}/${locale}${slug ? `/${slug}` : ""}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      locale,
      type: "website",
      ...(image && { images: [{ url: image }] }),
    },
  };
}
