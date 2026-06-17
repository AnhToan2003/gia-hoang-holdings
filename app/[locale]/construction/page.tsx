import { Suspense } from "react";
import type { Locale } from "@/src/shared/config/i18n";
import { buildMetadata } from "@/src/shared/seo/metadata";
import { getAllConstructions } from "@/src/backend/services/construction.service";
import { Container }          from "@/src/frontend/components/ui/Container";
import { SearchBar }          from "@/src/frontend/components/ui/SearchBar";
import { FilterPanel }        from "@/src/frontend/components/ui/FilterPanel";
import { ConstructionCard }   from "@/src/frontend/components/sections/ConstructionCard";
import { PageHeader }         from "@/src/frontend/components/layout/PageHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return buildMetadata({
    title: "Dịch vụ xây dựng — Gia Nguyen Holdings",
    description: "Thi công xây dựng và cải tạo mặt bằng thương mại chuyên nghiệp tại TP.HCM.",
    locale,
    slug: "construction",
  });
}

const TYPE_OPTIONS = [
  { label: "Xây mới",      value: "new_build" },
  { label: "Cải tạo",      value: "renovation" },
  { label: "Hoàn thiện",   value: "fit_out" },
  { label: "Nội thất",     value: "interior" },
];

export default async function ConstructionPage({
  params,
  searchParams,
}: {
  params:       Promise<{ locale: Locale }>;
  searchParams: Promise<{ keyword?: string; city?: string; category?: string; priceMin?: string; priceMax?: string; page?: string }>;
}) {
  const { locale } = await params;
  const sp         = await searchParams;
  const page       = Math.max(1, Number(sp.page ?? "1"));

  const { data: allProjects } = await getAllConstructions(1, 1000);

  let projects = allProjects;

  if (sp.keyword) {
    const kw = sp.keyword.toLowerCase();
    projects = projects.filter(
      (c) => c.title.toLowerCase().includes(kw) || c.description.toLowerCase().includes(kw)
    );
  }
  if (sp.city)     projects = projects.filter((c) => c.location.city === sp.city);
  if (sp.category) projects = projects.filter((c) => c.type === sp.category);
  if (sp.priceMin) projects = projects.filter((c) => (c.pricing.estimatedCost ?? 0) >= Number(sp.priceMin));
  if (sp.priceMax) projects = projects.filter((c) => (c.pricing.estimatedCost ?? Infinity) <= Number(sp.priceMax));

  const pageSize   = 12;
  const totalCount = projects.length;
  const paginated  = projects.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <Container>
      <PageHeader
        title="Xây dựng & Thi công"
        description="Xây mới, cải tạo và hoàn thiện mặt bằng thương mại chuyên nghiệp"
        count={totalCount}
      />

      <div className="flex gap-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <Suspense>
            <FilterPanel
              config={{
                categories:    TYPE_OPTIONS,
                categoryLabel: "Loại công trình",
                showPrice:     true,
                priceLabel:    "Chi phí ước tính (VNĐ)",
              }}
            />
          </Suspense>
        </aside>

        <div className="flex-1 min-w-0">
          <Suspense>
            <SearchBar placeholder="Tìm kiếm dự án xây dựng..." />
          </Suspense>

          {paginated.length === 0 ? (
            <div className="mt-12 text-center text-gray-500">
              <p className="text-lg font-medium">Không tìm thấy kết quả</p>
              <p className="text-sm">Thử thay đổi từ khóa hoặc bộ lọc</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {paginated.map((project) => (
                <ConstructionCard key={project.id} construction={project} locale={locale} />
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
                      ? "bg-orange-600 text-white"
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
