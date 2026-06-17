import Link from "next/link";
import type { Land, LandStatus, LandPurpose } from "@/src/shared/types/domain/Land";
import { Badge } from "@/src/frontend/components/ui/Badge";

const statusMap: Record<LandStatus, { label: string; variant: "green" | "yellow" | "gray" }> = {
  available: { label: "Còn trống",     variant: "green" },
  reserved:  { label: "Đang đặt cọc", variant: "yellow" },
  leased:    { label: "Đã cho thuê",  variant: "gray" },
};

const purposeLabels: Record<LandPurpose, string> = {
  restaurant: "Nhà hàng",
  cafe:       "Cafe",
  shop:       "Cửa hàng",
  sports:     "Thể thao",
  office:     "Văn phòng",
  other:      "Khác",
};

function formatVND(amount: number): string {
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(0)} triệu`;
  }
  return new Intl.NumberFormat("vi-VN").format(amount);
}

interface LandCardProps {
  land: Land;
  locale: string;
}

export function LandCard({ land, locale }: LandCardProps) {
  const status = statusMap[land.status];

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image placeholder */}
      <div className="flex h-44 items-center justify-center rounded-t-xl bg-gradient-to-br from-blue-50 to-blue-100">
        <svg className="h-12 w-12 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">{land.title}</h3>
          <Badge label={status.label} variant={status.variant} />
        </div>

        <p className="mb-3 flex items-center gap-1 text-xs text-gray-500">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {land.location.district}, {land.location.city}
        </p>

        <div className="mb-3 flex items-center gap-3 text-xs text-gray-600">
          <span className="font-medium text-blue-700 text-sm">
            {formatVND(land.pricing.monthlyRent)} {land.pricing.currency}/tháng
          </span>
          <span className="text-gray-400">|</span>
          <span>{land.area} m²</span>
        </div>

        <div className="mb-4 flex flex-wrap gap-1">
          {land.purpose.slice(0, 3).map((p) => (
            <Badge key={p} label={purposeLabels[p]} variant="blue" />
          ))}
        </div>

        <div className="mt-auto">
          <Link
            href={`/${locale}/land/${land.id}`}
            className="block w-full rounded-lg border border-blue-600 py-2 text-center text-sm font-medium text-blue-600 transition-colors hover:bg-blue-600 hover:text-white"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}
