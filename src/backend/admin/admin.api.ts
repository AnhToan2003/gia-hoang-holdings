import type { NextRequest } from 'next/server'
import { AdminService } from './admin.service'
import { requirePermission } from '@/src/backend/auth/middleware'
import { apiOk, ApiErrors } from '@/src/backend/api/response'
import type { Role } from '@/src/backend/auth/auth.types'

type ServiceError = Error & { code?: string }

function handleServiceError(err: unknown) {
  const e = err as ServiceError
  if (e.code === 'NOT_FOUND') return ApiErrors.notFound('Land')
  if (e.code === 'FORBIDDEN') return ApiErrors.forbidden()
  return ApiErrors.internal()
}

export async function handleAdminListLands(request: NextRequest) {
  const auth = await requirePermission(request, 'admin', 'access')
  if (!auth.ok) return auth.response
  try {
    const lands = await AdminService.listLands(auth.user.role as Role)
    return apiOk(lands, 'Lands retrieved', { total: lands.length })
  } catch (err) { return handleServiceError(err) }
}

export async function handleAdminCreateLand(request: NextRequest, body: unknown) {
  const auth = await requirePermission(request, 'land', 'create')
  if (!auth.ok) return auth.response
  try {
    const land = await AdminService.createLand(auth.user.role as Role, body as never)
    return apiOk(land, 'Land created', undefined, 201)
  } catch (err) { return handleServiceError(err) }
}

export async function handleAdminUpdateLand(request: NextRequest, id: string, body: unknown) {
  const auth = await requirePermission(request, 'land', 'update')
  if (!auth.ok) return auth.response
  try {
    const land = await AdminService.updateLand(auth.user.role as Role, id, body as never)
    return apiOk(land, 'Land updated')
  } catch (err) { return handleServiceError(err) }
}

export async function handleAdminDeleteLand(request: NextRequest, id: string) {
  const auth = await requirePermission(request, 'land', 'delete')
  if (!auth.ok) return auth.response
  try {
    await AdminService.deleteLand(auth.user.role as Role, id)
    return apiOk(null, 'Land deleted')
  } catch (err) { return handleServiceError(err) }
}
