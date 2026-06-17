import { Suspense } from "react";
import type { Locale } from "@/src/shared/config/i18n";
import { buildMetadata } from "@/src/shared/seo/metadata";
import { getAllServices } from "@/src/backend/services/service.service";
import { Container }     from "@/src/frontend/components/ui/Container";
import { SearchBar }     from "@/src/frontend/components/ui/SearchBar";
import { FilterPanel }   from "@/src/frontend/components/ui/FilterPanel";
import { ServiceCard }   from "@/src/frontend/components/sections/ServiceCard";
import { PageHeader }    from "@/src/frontend/components/layout/PageHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return buildMetadata({
    title: "Dịch vụ thương mại — Gia Nguyen Holdings",
    description: "Dịch vụ setup và thiết kế cafe, nhà hàng, cửa hàng, khu thể thao tại Việt Nam.",
    locale,
    slug: "services",
  });
}

const CATEGORY_OPTIONS = [
  { label: "Cafe",       value: "cafe" },
  { label: "Nhà hàng",   value: "restaurant" },
  { label: "Cửa hàng",   value: "shop" },
  { label: "Thể thao",   value: "sports" },
];

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params:       Promise<{ locale: Locale }>;
  searchParams: Promise<{ keyword?: string; city?: string; category?: string; priceMin?: string; priceMax?: string; page?: string }>;
}) {
  const { locale } = await params;
  const sp         = await searchParams;
  const page       = Math.max(1, Number(sp.page ?? "1"));

  const { data: allServices } = await getAllServices(1, 1000);

  let services = allServices;

  if (sp.keyword) {
    const kw = sp.keyword.toLowerCase();
    services = services.filter(
      (s) => s.title.toLowerCase().includes(kw) || s.description.toLowerCase().includes(kw)
    );
  }
  if (sp.city)     services = services.filter((s) => s.location.city === sp.city);
  if (sp.category) services = services.filter((s) => s.category === sp.category);
  if (sp.priceMin) services = services.filter((s) => s.pricing.startingFrom >= Number(sp.priceMin));
  if (sp.priceMax) services = services.filter((s) => s.pricing.startingFrom <= Number(sp.priceMax));

  const pageSize   = 12;
  const totalCount = services.length;
  const paginated  = services.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <Container>
      <PageHeader
        title="Dịch vụ thương mại"
        description="Dịch vụ setup và thiết kế không gian kinh doanh chuyên nghiệp"
        count={totalCount}
      />

      <div className="flex gap-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <Suspense>
            <FilterPanel
              config={{
                categories:    CATEGORY_OPTIONS,
                categoryLabel: "Loại dịch vụ",
                showPrice:     true,
                priceLabel:    "Ngân sách (VNĐ)",
              }}
            />
          </Suspense>
        </aside>

        <div className="flex-1 min-w-0">
          <Suspense>
            <SearchBar placeholder="Tìm kiếm dịch vụ..." />
          </Suspense>

          {paginated.length === 0 ? (
            <div className="mt-12 text-center text-gray-500">
              <p className="text-lg font-medium">Không tìm thấy kết quả</p>
              <p className="text-sm">Thử thay đổi từ khóa hoặc bộ lọc</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {paginated.map((service) => (
                <ServiceCard key={service.id} service={service} locale={locale} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <a
                  key={p}
                  href={`?page=${p}${sp.keyword ? `&keyword=${sp.keyword}` : ""}`}
                  className={[
                    "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium",
                    p === page
                      ? "bg-purple-600 text-white"
                      : "border border-gray-300 text-gray-600 hover:bg-gray-50",
                  ].join(" ")}
                >
                  {p}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
