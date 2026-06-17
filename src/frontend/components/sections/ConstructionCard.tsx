import Link from "next/link";
import type { Construction, ConstructionType, ConstructionStatus } from "@/src/shared/types/domain/Construction";
import { Badge } from "@/src/frontend/components/ui/Badge";

const typeMap: Record<ConstructionType, { label: string }> = {
  new_build:  { label: "Xây mới" },
  renovation: { label: "Cải tạo" },
  fit_out:    { label: "Hoàn thiện" },
  interior:   { label: "Nội thất" },
};

const statusMap: Record<ConstructionStatus, { label: string; variant: "green" | "blue" | "yellow" | "gray" }> = {
  planning:    { label: "Lên kế hoạch",  variant: "blue" },
  in_progress: { label: "Đang thi công", variant: "yellow" },
  completed:   { label: "Hoàn thành",    variant: "green" },
  on_hold:     { label: "Tạm dừng",      variant: "gray" },
};

interface ConstructionCardProps {
  construction: Construction;
  locale: string;
}

export function ConstructionCard({ construction, locale }: ConstructionCardProps) {
  const type   = typeMap[construction.type];
  const status = statusMap[construction.status];

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image placeholder */}
      <div className="flex h-44 items-center justify-center rounded-t-xl bg-gradient-to-br from-orange-50 to-orange-100">
        <svg className="h-12 w-12 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">{construction.title}</h3>
          <Badge label={status.label} variant={status.variant} />
        </div>

        <div className="mb-2">
          <Badge label={type.label} variant="gray" />
        </div>

        <p className="mb-3 flex items-center gap-1 text-xs text-gray-500">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {construction.location.district}, {construction.location.city}
        </p>

        <div className="mb-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
          {construction.pricing.estimatedCost !== undefined && (
            <div>
              <span className="text-gray-400">Chi phí</span>
              <p className="font-semibold text-orange-700">
                {new Intl.NumberFormat("vi-VN").format(construction.pricing.estimatedCost / 1_000_000)}M{" "}
                {construction.pricing.currency}
              </p>
            </div>
          )}
          {construction.area !== undefined && (
            <div>
              <span className="text-gray-400">Diện tích</span>
              <p className="font-medium">{construction.area} m²</p>
            </div>
          )}
          {construction.duration && (
            <div>
              <span className="text-gray-400">Thời gian</span>
              <p className="font-medium">{construction.duration}</p>
            </div>
          )}
        </div>

        <div className="mt-auto">
          <Link
            href={`/${locale}/construction/${construction.id}`}
            className="block w-full rounded-lg border border-orange-600 py-2 text-center text-sm font-medium text-orange-600 transition-colors hover:bg-orange-600 hover:text-white"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}
