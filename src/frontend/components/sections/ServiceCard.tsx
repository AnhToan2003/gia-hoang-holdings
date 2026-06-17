import Link from "next/link";
import type { Service, ServiceCategory, ServiceStatus } from "@/src/shared/types/domain/Service";
import { Badge } from "@/src/frontend/components/ui/Badge";

const categoryMap: Record<ServiceCategory, { label: string; variant: "blue" | "purple" | "green" | "yellow" }> = {
  cafe:       { label: "Cafe",       variant: "blue" },
  restaurant: { label: "Nhà hàng",  variant: "purple" },
  shop:       { label: "Cửa hàng",  variant: "green" },
  sports:     { label: "Thể thao",  variant: "yellow" },
};

const statusMap: Record<ServiceStatus, { label: string; variant: "green" | "gray" | "blue" }> = {
  active:       { label: "Đang hoạt động",  variant: "green" },
  inactive:     { label: "Tạm dừng",        variant: "gray" },
  coming_soon:  { label: "Sắp ra mắt",      variant: "blue" },
};

interface ServiceCardProps {
  service: Service;
  locale: string;
}

export function ServiceCard({ service, locale }: ServiceCardProps) {
  const cat    = categoryMap[service.category];
  const status = statusMap[service.status];

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image placeholder */}
      <div className="flex h-44 items-center justify-center rounded-t-xl bg-gradient-to-br from-purple-50 to-purple-100">
        <svg className="h-12 w-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">{service.title}</h3>
          <Badge label={status.label} variant={status.variant} />
        </div>

        <div className="mb-2">
          <Badge label={cat.label} variant={cat.variant} />
        </div>

        <p className="mb-3 flex items-center gap-1 text-xs text-gray-500">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {service.location.district}, {service.location.city}
        </p>

        <p className="mb-3 text-sm font-semibold text-purple-700">
          Từ {new Intl.NumberFormat("vi-VN").format(service.pricing.startingFrom)}{" "}
          {service.pricing.currency}/{service.pricing.unit === "project" ? "dự án" : service.pricing.unit}
        </p>

        {service.features.length > 0 && (
          <ul className="mb-4 space-y-1">
            {service.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center gap-1.5 text-xs text-gray-600">
                <svg className="h-3.5 w-3.5 shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          <Link
            href={`/${locale}/services/${service.id}`}
            className="block w-full rounded-lg border border-purple-600 py-2 text-center text-sm font-medium text-purple-600 transition-colors hover:bg-purple-600 hover:text-white"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}
