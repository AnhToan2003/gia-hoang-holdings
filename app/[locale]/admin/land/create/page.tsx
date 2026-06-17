"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

const PURPOSE_OPTIONS = [
  { value: "RESTAURANT", label: "Nhà hàng" },
  { value: "CAFE",       label: "Cafe" },
  { value: "SHOP",       label: "Cửa hàng" },
  { value: "SPORTS",     label: "Thể thao" },
  { value: "OFFICE",     label: "Văn phòng" },
  { value: "OTHER",      label: "Khác" },
];

export default function CreateLandPage() {
  const params = useParams<{ locale: string }>();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState<string | null>(null);
  const [selectedPurpose, setSelectedPurpose] = useState<string[]>([]);

  function togglePurpose(value: string) {
    setSelectedPurpose((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const body = {
      title:         form.get("title"),
      description:   form.get("description"),
      address:       form.get("address"),
      city:          form.get("city"),
      district:      form.get("district"),
      lat:           Number(form.get("lat")),
      lng:           Number(form.get("lng")),
      area:          Number(form.get("area")),
      monthlyRent:   Number(form.get("monthlyRent")),
      currency:      form.get("currency"),
      negotiable:    form.get("negotiable") === "true",
      status:        form.get("status"),
      purpose:       selectedPurpose,
      ownerId:       "placeholder-owner-id",
    };

    try {
      const res = await fetch("/api/v1/admin/land", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message ?? "Lỗi khi tạo mặt bằng");
      }
      router.push(`/${params.locale}/admin/land`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-xl font-bold text-gray-900">Thêm mặt bằng mới</h1>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        <Field label="Tên mặt bằng *" name="title" placeholder="VD: Mặt bằng Nguyễn Huệ" required />
        <Field label="Mô tả *" name="description" type="textarea" placeholder="Mô tả chi tiết mặt bằng..." required />
        <Field label="Địa chỉ *" name="address" placeholder="Số nhà, tên đường" required />

        <div className="grid grid-cols-2 gap-4">
          <Field label="Thành phố *" name="city" placeholder="TP. Hồ Chí Minh" required />
          <Field label="Quận/Huyện *" name="district" placeholder="Quận 1" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Vĩ độ (lat)" name="lat" type="number" placeholder="10.7769" />
          <Field label="Kinh độ (lng)" name="lng" type="number" placeholder="106.7009" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Diện tích (m²) *" name="area" type="number" placeholder="120" required />
          <Field label="Giá thuê/tháng *" name="monthlyRent" type="number" placeholder="50000000" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Tiền tệ" name="currency" options={[{ value: "VND", label: "VNĐ" }, { value: "USD", label: "USD" }]} />
          <SelectField label="Trạng thái" name="status" options={[
            { value: "AVAILABLE", label: "Còn trống" },
            { value: "RESERVED",  label: "Đặt cọc" },
            { value: "LEASED",    label: "Đã thuê" },
          ]} />
        </div>

        {/* Purpose multi-select */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Loại hình kinh doanh *</label>
          <div className="flex flex-wrap gap-2">
            {PURPOSE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => togglePurpose(opt.value)}
                className={[
                  "rounded-full border px-3 py-1 text-sm transition-colors",
                  selectedPurpose.includes(opt.value)
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-300 text-gray-600 hover:border-blue-400",
                ].join(" ")}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Đang lưu..." : "Tạo mặt bằng"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label, name, type = "text", placeholder, required,
}: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      {type === "textarea" ? (
        <textarea
          id={name} name={name} placeholder={placeholder} required={required} rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      ) : (
        <input
          id={name} name={name} type={type} placeholder={placeholder} required={required}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      )}
    </div>
  );
}

function SelectField({
  label, name, options,
}: {
  label: string; name: string; options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      <select
        id={name} name={name}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
