'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import type { Land } from '@/src/shared/types/domain/Land'

const PURPOSE_OPTIONS = [
  { value: 'RESTAURANT', label: 'Nhà hàng' },
  { value: 'CAFE',       label: 'Cafe' },
  { value: 'SHOP',       label: 'Cửa hàng' },
  { value: 'SPORTS',     label: 'Thể thao' },
  { value: 'OFFICE',     label: 'Văn phòng' },
  { value: 'OTHER',      label: 'Khác' },
]

export default function EditLandPage() {
  const params = useParams<{ locale: string; id: string }>()
  const router = useRouter()

  const [land, setLand]             = useState<Land | null>(null)
  const [loading, setLoading]       = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]           = useState<string | null>(null)
  const [selectedPurpose, setSelectedPurpose] = useState<string[]>([])

  // Prefill data on mount
  useEffect(() => {
    fetch(`/api/v1/land/${params.id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data) {
          setLand(d.data)
          setSelectedPurpose((d.data.purpose as string[]).map((p: string) => p.toUpperCase()))
        } else {
          setError('Không tìm thấy mặt bằng')
        }
      })
      .catch(() => setError('Lỗi tải dữ liệu'))
      .finally(() => setLoading(false))
  }, [params.id])

  function togglePurpose(value: string) {
    setSelectedPurpose((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    )
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const body = {
      title:       form.get('title'),
      description: form.get('description'),
      address:     form.get('address'),
      city:        form.get('city'),
      district:    form.get('district'),
      area:        Number(form.get('area')),
      monthlyRent: Number(form.get('monthlyRent')),
      status:      form.get('status'),
      purpose:     selectedPurpose,
    }

    try {
      const res = await fetch(`/api/v1/admin/land/${params.id}`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message ?? 'Lỗi khi cập nhật')
      }
      router.push(`/${params.locale}/admin/land`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi không xác định')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="flex h-40 items-center justify-center">
          <div className="text-sm text-gray-500">Đang tải dữ liệu...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-xl font-bold text-gray-900">
        Sửa mặt bằng <span className="font-mono text-base text-gray-400">#{params.id.slice(0, 8)}</span>
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        <Field label="Tên mặt bằng *" name="title" required defaultValue={land?.title} />
        <Field label="Mô tả *" name="description" type="textarea" required defaultValue={land?.description} />
        <Field label="Địa chỉ *" name="address" required defaultValue={land?.location.address} />

        <div className="grid grid-cols-2 gap-4">
          <Field label="Thành phố *" name="city" required defaultValue={land?.location.city} />
          <Field label="Quận/Huyện *" name="district" required defaultValue={land?.location.district} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Diện tích (m²)" name="area" type="number" defaultValue={String(land?.area ?? '')} />
          <Field label="Giá thuê/tháng" name="monthlyRent" type="number" defaultValue={String(land?.pricing.monthlyRent ?? '')} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Trạng thái</label>
          <select
            name="status" defaultValue={land?.status.toUpperCase()}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="AVAILABLE">Còn trống</option>
            <option value="RESERVED">Đặt cọc</option>
            <option value="LEASED">Đã thuê</option>
          </select>
        </div>

        {/* Purpose multi-select */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">Loại hình kinh doanh</label>
          <div className="flex flex-wrap gap-2">
            {PURPOSE_OPTIONS.map((opt) => (
              <button
                key={opt.value} type="button"
                onClick={() => togglePurpose(opt.value)}
                className={[
                  'rounded-full border px-3 py-1 text-sm transition-colors',
                  selectedPurpose.includes(opt.value)
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-300 text-gray-600 hover:border-blue-400',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit" disabled={submitting}
            className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
          <button
            type="button" onClick={() => router.back()}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label, name, type = 'text', required, defaultValue,
}: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      {type === 'textarea' ? (
        <textarea
          id={name} name={name} required={required} rows={3} defaultValue={defaultValue}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      ) : (
        <input
          id={name} name={name} type={type} required={required} defaultValue={defaultValue}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      )}
    </div>
  )
}
