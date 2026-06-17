"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterPanelConfig {
  categories?: FilterOption[];
  categoryLabel?: string;
  showPrice?: boolean;
  priceLabel?: string;
  priceUnit?: string;
}

interface FilterPanelProps {
  config?: FilterPanelConfig;
}

const VI_CITIES: FilterOption[] = [
  { label: "Tất cả", value: "" },
  { label: "TP. Hồ Chí Minh", value: "TP. Hồ Chí Minh" },
  { label: "Hà Nội", value: "Hà Nội" },
  { label: "Bình Dương", value: "Bình Dương" },
  { label: "Đà Nẵng", value: "Đà Nẵng" },
];

export function FilterPanel({ config }: FilterPanelProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [city, setCity]         = useState(searchParams.get("city") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [priceMin, setPriceMin] = useState(searchParams.get("priceMin") ?? "");
  const [priceMax, setPriceMax] = useState(searchParams.get("priceMax") ?? "");

  useEffect(() => {
    setCity(searchParams.get("city") ?? "");
    setCategory(searchParams.get("category") ?? "");
    setPriceMin(searchParams.get("priceMin") ?? "");
    setPriceMax(searchParams.get("priceMax") ?? "");
  }, [searchParams]);

  function apply() {
    const params = new URLSearchParams(searchParams.toString());
    if (city)     params.set("city", city);     else params.delete("city");
    if (category) params.set("category", category); else params.delete("category");
    if (priceMin) params.set("priceMin", priceMin); else params.delete("priceMin");
    if (priceMax) params.set("priceMax", priceMax); else params.delete("priceMax");
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  function reset() {
    setCity(""); setCategory(""); setPriceMin(""); setPriceMax("");
    router.push(pathname);
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-900">Bộ lọc</h3>

      <div className="space-y-4">
        {/* City */}
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">Thành phố</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {VI_CITIES.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Category (optional) */}
        {config?.categories && config.categories.length > 0 && (
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">
              {config.categoryLabel ?? "Danh mục"}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="">Tất cả</option>
              {config.categories.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        )}

        {/* Price range */}
        {config?.showPrice !== false && (
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">
              {config?.priceLabel ?? "Giá thuê (VNĐ/tháng)"}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                placeholder="Từ"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
              <span className="text-gray-400">–</span>
              <input
                type="number"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                placeholder="Đến"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={apply}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Áp dụng
        </button>
        <button
          onClick={reset}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          Xóa
        </button>
      </div>
    </div>
  );
}
