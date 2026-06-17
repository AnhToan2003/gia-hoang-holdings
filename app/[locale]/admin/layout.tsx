import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { LogoutButton } from '@/src/frontend/components/layout/LogoutButton'

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s | Admin — Gia Nguyen Holdings' },
}

const ADMIN_NAV = [
  {
    href:  '/admin',
    label: 'Dashboard',
    icon:  'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    href:  '/admin/land',
    label: 'Mặt bằng',
    icon:  'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
]

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params:   Promise<{ locale: string }>
}) {
  const { locale } = await params

  // Auth protection — skip for login page handled by middleware
  const jar   = await cookies()
  const token = jar.get('adminToken')
  if (!token) redirect(`/${locale}/admin/login`)

  return (
    <div className="flex min-h-[calc(100vh-57px)]">
      {/* Sidebar */}
      <aside className="flex w-56 shrink-0 flex-col border-r border-gray-200 bg-white px-3 py-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Admin Panel
        </p>

        <nav className="flex-1 space-y-1">
          {ADMIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
              </svg>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-gray-100 pt-2">
          <LogoutButton />
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto bg-gray-50 p-6">{children}</main>
    </div>
  )
}
