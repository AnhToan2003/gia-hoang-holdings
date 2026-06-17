'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  landId: string
  landTitle: string
}

export function DeleteLandButton({ landId, landTitle }: Props) {
  const router  = useRouter()
  const [open, setOpen]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  async function handleDelete() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/v1/admin/land/${landId}`, { method: 'DELETE' })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message ?? 'Xóa thất bại')
      }
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi không xác định')
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-red-500 hover:underline text-sm"
      >
        Xóa
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-2 font-semibold text-gray-900">Xác nhận xóa</h3>
            <p className="mb-4 text-sm text-gray-600">
              Bạn có chắc muốn xóa mặt bằng{' '}
              <span className="font-medium text-gray-900">&quot;{landTitle}&quot;</span>?
              Hành động này không thể hoàn tác.
            </p>

            {error && (
              <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            )}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                disabled={loading}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? 'Đang xóa...' : 'Xóa mặt bằng'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
