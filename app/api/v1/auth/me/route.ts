import type { NextRequest } from 'next/server'
import { requireAuth } from '@/src/backend/auth/middleware'
import { apiOk } from '@/src/backend/api/response'

export async function GET(request: NextRequest) {
  const auth = await requireAuth(request)
  if (!auth.ok) return auth.response
  return apiOk(auth.user, 'User retrieved')
}
