import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { Locale } from '@/src/shared/config/i18n'
import { getLandById } from '@/src/backend/services/land.service'
import { buildMetadata } from '@/src/shared/seo/metadata'
import { Container } from '@/src/frontend/components/ui/Container'
import { Badge } from '@/src/frontend/components/ui/Badge'
import type { LandStatus, LandPurpose } from '@/src/shared/types/domain/Land'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>
}): Promise<Metadata> {
  const { locale, id } = await params
  const land = await getLandById(id)
  if (!land) return { title: 'Không tìm thấy mặt bằng' }

  return buildMetadata({
    title:       `${land.title} — Gia Nguyen Holdings`,
    description: land.description.slice(0, 160),
    locale,
    slug:        `land/${id}`,
  })
}

const statusMap: Record<LandStatus, { label: string; variant: 'green' | 'yellow' | 'gray' }> = {
  available: { label: 'Còn trống',      variant: 'green' },
  reserved:  { label: 'Đang đặt cọc',  variant: 'yellow' },
  leased:    { label: 'Đã cho thuê',   variant: 'gray' },
}

const purposeLabels: Record<LandPurpose, string> = {
  restaurant: 'Nhà hàng',
  cafe:       'Cafe',
  shop:       'Cửa hàng',
  sports:     'Thể thao',
  office:     'Văn phòng',
  other:      'Khác',
}

function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)
}

export default async function LandDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>
}) {
  const { locale, id } = await params
  const land = await getLandById(id)

  if (!land) notFound()

  const status = statusMap[land.status]

  return (
    <Container>
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-gray-500">
        <Link href={`/${locale}/land`} className="hover:text-blue-600">Mặt bằng</Link>
        <span>/</span>
        <span className="text-gray-900">{land.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image placeholder */}
          <div className="flex h-72 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100">
            <svg className="h-20 w-20 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>

          {/* Title + status */}
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900">{land.title}</h1>
            <Badge label={status.label} variant={status.variant} />
          </div>

          {/* Description */}
          <div>
            <h2 className="mb-2 font-semibold text-gray-900">Mô tả</h2>
            <p className="text-sm leading-relaxed text-gray-600">{land.description}</p>
          </div>

          {/* Purpose tags */}
          <div>
            <h2 className="mb-2 font-semibold text-gray-900">Phù hợp với</h2>
            <div className="flex flex-wrap gap-2">
              {land.purpose.map((p) => (
                <Badge key={p} label={purposeLabels[p]} variant="blue" />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          {/* Pricing card */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Giá thuê</p>
            <p className="mt-1 text-2xl font-bold text-blue-700">
              {formatVND(land.pricing.monthlyRent)}
            </p>
            <p className="text-sm text-gray-500">/tháng</p>
            {land.pricing.negotiable && (
              <p className="mt-2 text-sm text-green-600">Có thể thương lượng</p>
            )}
            {land.pricing.depositMonths != null && (
              <p className="mt-1 text-sm text-gray-500">Đặt cọc: {land.pricing.depositMonths} tháng</p>
            )}
          </div>

          {/* Details */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm space-y-3">
            <h3 className="font-semibold text-gray-900">Thông tin chi tiết</h3>

            <DetailRow icon="📐" label="Diện tích" value={`${land.area} m²`} />
            <DetailRow icon="📍" label="Địa chỉ" value={land.location.address} />
            <DetailRow icon="🏙️" label="Quận/Huyện" value={land.location.district} />
            <DetailRow icon="🗺️" label="Thành phố" value={land.location.city} />
          </div>

          {/* CTA */}
          <a
            href={`tel:+84000000000`}
            className="block w-full rounded-xl bg-blue-600 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Liên hệ ngay
          </a>

          <Link
            href={`/${locale}/land`}
            className="block w-full rounded-xl border border-gray-300 py-3 text-center text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Xem tất cả mặt bằng
          </Link>
        </div>
      </div>
    </Container>
  )
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 text-sm">
      <span>{icon}</span>
      <span className="w-24 shrink-0 text-gray-500">{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  )
}
