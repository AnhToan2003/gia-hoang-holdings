import type { Metadata } from "next";
import "@/src/frontend/styles/globals.css";
import { buildOrganizationSchema } from "@/src/shared/seo/schema";
import { Navbar } from "@/src/frontend/components/layout/Navbar";

export const metadata: Metadata = {
  title: {
    default:  "Gia Nguyen Holdings",
    template: "%s | Gia Nguyen Holdings",
  },
  description: "Nền tảng cho thuê đất thương mại và xây dựng hàng đầu Việt Nam",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const orgSchema  = buildOrganizationSchema();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Navbar />
        <div className="py-6">{children}</div>
      </body>
    </html>
  );
}
