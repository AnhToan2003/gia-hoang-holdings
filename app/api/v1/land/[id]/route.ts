import type { NextRequest } from 'next/server'
import { handleGetLandById } from '@/src/backend/api/land'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!id || id.trim().length === 0) {
    const { ApiErrors } = await import('@/src/backend/api/response')
    return ApiErrors.badRequest('Invalid land ID')
  }
  return handleGetLandById(id)
}
