'use client'

import { clearAdminSession } from '@/app/[locale]/admin/actions'
import { useParams } from 'next/navigation'

export function LogoutButton() {
  const params = useParams<{ locale: string }>()

  return (
    <button
      onClick={() => clearAdminSession(params.locale ?? 'vi')}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
    >
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
      Đăng xuất
    </button>
  )
}
