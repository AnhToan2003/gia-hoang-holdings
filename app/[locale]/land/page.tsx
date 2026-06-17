import { Suspense } from "react";
import type { Locale } from "@/src/shared/config/i18n";
import { buildMetadata } from "@/src/shared/seo/metadata";
import { getAllLands } from "@/src/backend/services/land.service";
import { Container }    from "@/src/frontend/components/ui/Container";
import { SearchBar }    from "@/src/frontend/components/ui/SearchBar";
import { FilterPanel }  from "@/src/frontend/components/ui/FilterPanel";
import { MapPlaceholder } from "@/src/frontend/components/ui/MapPlaceholder";
import { LandCard }     from "@/src/frontend/components/sections/LandCard";
import { PageHeader }   from "@/src/frontend/components/layout/PageHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return buildMetadata({
    title: "Mặt bằng cho thuê — Gia Nguyen Holdings",
    description: "Danh sách mặt bằng thương mại cho thuê tại TP.HCM: nhà hàng, cafe, cửa hàng, thể thao.",
    locale,
    slug: "land",
  });
}

export default async function LandPage({
  params,
  searchParams,
}: {
  params:       Promise<{ locale: Locale }>;
  searchParams: Promise<{ keyword?: string; city?: string; priceMin?: string; priceMax?: string; page?: string }>;
}) {
  const { locale } = await params;
  const sp         = await searchParams;
  const page       = Math.max(1, Number(sp.page ?? "1"));

  // Fetch via service layer (API contract: /api/v1/land)
  const { data: allLands } = await getAllLands(1, 1000);

  // Filter in-memory (Phase 7 will replace with DB queries)
  let lands = allLands;

  if (sp.keyword) {
    const kw = sp.keyword.toLowerCase();
    lands = lands.filter(
      (l) => l.title.toLowerCase().includes(kw) || l.description.toLowerCase().includes(kw)
    );
  }
  if (sp.city) {
    lands = lands.filter((l) => l.location.city === sp.city);
  }
  if (sp.priceMin) {
    lands = lands.filter((l) => l.pricing.monthlyRent >= Number(sp.priceMin));
  }
  if (sp.priceMax) {
    lands = lands.filter((l) => l.pricing.monthlyRent <= Number(sp.priceMax));
  }

  // Paginate
  const pageSize    = 12;
  const totalCount  = lands.length;
  const paginated   = lands.slice((page - 1) * pageSize, page * pageSize);
  const totalPages  = Math.ceil(totalCount / pageSize);

  return (
    <Container>
      <PageHeader
        title="Mặt bằng cho thuê"
        description="Tìm mặt bằng kinh doanh phù hợp tại TP.HCM và các tỉnh thành"
        count={totalCount}
      />

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 space-y-4 lg:block">
          <Suspense>
            <FilterPanel config={{ showPrice: true, priceLabel: "Giá thuê (VNĐ/tháng)" }} />
          </Suspense>
          <MapPlaceholder />
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <Suspense>
            <SearchBar placeholder="Tìm kiếm mặt bằng..." />
          </Suspense>

          {paginated.length === 0 ? (
            <div className="mt-12 text-center text-gray-500">
              <p className="text-lg font-medium">Không tìm thấy kết quả</p>
              <p className="text-sm">Thử thay đổi từ khóa hoặc bộ lọc</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {paginated.map((land) => (
                <LandCard key={land.id} land={land} locale={locale} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <a
                  key={p}
                  href={`?page=${p}${sp.keyword ? `&keyword=${sp.keyword}` : ""}${sp.city ? `&city=${sp.city}` : ""}`}
                  className={[
                    "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium",
                    p === page
                      ? "bg-blue-600 text-white"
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
