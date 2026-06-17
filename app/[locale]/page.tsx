import Link from "next/link";
import type { Locale } from "@/src/shared/config/i18n";
import { buildMetadata } from "@/src/shared/seo/metadata";
import { Container } from "@/src/frontend/components/ui/Container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return buildMetadata({
    title: "Gia Nguyen Holdings — Cho thuê đất thương mại",
    description: "Nền tảng cho thuê đất thương mại và xây dựng hàng đầu Việt Nam",
    locale,
  });
}

const DOMAINS = [
  {
    href:        "/land",
    title:       "Mặt bằng cho thuê",
    description: "Tìm mặt bằng kinh doanh phù hợp: nhà hàng, cafe, cửa hàng, thể thao.",
    color:       "blue",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    href:        "/services",
    title:       "Dịch vụ thương mại",
    description: "Setup và thiết kế không gian kinh doanh chuyên nghiệp từ A–Z.",
    color:       "purple",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href:        "/construction",
    title:       "Xây dựng & Thi công",
    description: "Xây mới, cải tạo và hoàn thiện mặt bằng thương mại chuyên nghiệp.",
    color:       "orange",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
] as const;

const colorMap: Record<string, string> = {
  blue:   "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
  orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
};

const btnColorMap: Record<string, string> = {
  blue:   "text-blue-600 hover:text-blue-700",
  purple: "text-purple-600 hover:text-purple-700",
  orange: "text-orange-600 hover:text-orange-700",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <Container>
      {/* Hero */}
      <section className="mb-12 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 px-8 py-16 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold">Gia Nguyen Holdings</h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-blue-100">
          Nền tảng cho thuê đất thương mại và xây dựng hàng đầu Việt Nam
        </p>
        <Link
          href={`/${locale}/land`}
          className="inline-block rounded-xl bg-white px-8 py-3 font-semibold text-blue-700 transition-opacity hover:opacity-90"
        >
          Tìm mặt bằng ngay
        </Link>
      </section>

      {/* Domain cards */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {DOMAINS.map((d) => (
          <Link
            key={d.href}
            href={`/${locale}${d.href}`}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className={["mb-4 inline-flex rounded-xl p-3 transition-colors", colorMap[d.color]].join(" ")}>
              {d.icon}
            </div>
            <h2 className="mb-2 text-lg font-semibold text-gray-900">{d.title}</h2>
            <p className="mb-4 text-sm text-gray-500">{d.description}</p>
            <span className={["text-sm font-medium", btnColorMap[d.color]].join(" ")}>
              Khám phá →
            </span>
          </Link>
        ))}
      </section>
    </Container>
  );
}
