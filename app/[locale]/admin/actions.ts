'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function setAdminSession(token: string, locale: string) {
  const jar = await cookies()
  jar.set('adminToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60,
    path: '/',
  })
  redirect(`/${locale}/admin`)
}

export async function clearAdminSession(locale: string) {
  const jar = await cookies()
  jar.delete('adminToken')
  redirect(`/${locale}/admin/login`)
}
