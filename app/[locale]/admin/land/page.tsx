import Link from 'next/link'
import type { Metadata } from 'next'
import type { Locale } from '@/src/shared/config/i18n'
import { getAllLands } from '@/src/backend/services/land.service'
import { Badge } from '@/src/frontend/components/ui/Badge'
import { DeleteLandButton } from '@/src/frontend/components/admin/DeleteLandButton'

export const metadata: Metadata = { title: 'Quản lý mặt bằng' }

const statusVariant = {
  available: 'green',
  reserved:  'yellow',
  leased:    'gray',
} as const

const statusLabel = {
  available: 'Còn trống',
  reserved:  'Đặt cọc',
  leased:    'Đã thuê',
} as const

export default async function AdminLandPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale }      = await params
  const { data: lands } = await getAllLands(1, 100)

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Quản lý mặt bằng</h1>
        <Link
          href={`/${locale}/admin/land/create`}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Thêm mặt bằng
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Tên mặt bằng</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Vị trí</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Diện tích</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Giá thuê</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Trạng thái</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {lands.map((land) => (
              <tr key={land.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{land.title}</td>
                <td className="px-4 py-3 text-gray-500">
                  {land.location.district}, {land.location.city}
                </td>
                <td className="px-4 py-3 text-gray-500">{land.area} m²</td>
                <td className="px-4 py-3 text-gray-700">
                  {new Intl.NumberFormat('vi-VN').format(land.pricing.monthlyRent / 1_000_000)}M{' '}
                  {land.pricing.currency}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    label={statusLabel[land.status]}
                    variant={statusVariant[land.status]}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/${locale}/admin/land/${land.id}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Sửa
                    </Link>
                    <span className="text-gray-300">|</span>
                    <DeleteLandButton landId={land.id} landTitle={land.title} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {lands.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-500">
            Chưa có mặt bằng nào. Hãy thêm mặt bằng đầu tiên.
          </div>
        )}
      </div>
    </div>
  )
}
