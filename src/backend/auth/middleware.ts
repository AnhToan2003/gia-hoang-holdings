import { NextRequest, NextResponse } from 'next/server'
import type { AuthUser } from './auth.types'
import { Role } from './auth.types'
import { extractUserFromToken } from './jwt'
import { hasPermission } from './rbac'

type Resource = Parameters<typeof hasPermission>[1]
type Action<R extends Resource> = Parameters<typeof hasPermission<R>>[2]

function unauthorized() {
  return NextResponse.json(
    { success: false, data: null, message: 'Authentication required',
      error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
    { status: 401 }
  )
}

function forbidden() {
  return NextResponse.json(
    { success: false, data: null, message: 'Insufficient permissions',
      error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } },
    { status: 403 }
  )
}

export async function extractAuthUser(request: NextRequest): Promise<AuthUser | null> {
  // Try Authorization header
  const header = request.headers.get('authorization')
  if (header?.startsWith('Bearer ')) {
    return extractUserFromToken(header.slice(7))
  }
  // Fallback: httpOnly cookie (for browser-based admin requests)
  const cookie = request.cookies.get('adminToken')
  if (cookie?.value) {
    return extractUserFromToken(cookie.value)
  }
  return null
}

export async function requireAuth(
  request: NextRequest
): Promise<{ ok: true; user: AuthUser } | { ok: false; response: NextResponse }> {
  const user = await extractAuthUser(request)
  if (!user) return { ok: false, response: unauthorized() }
  return { ok: true, user }
}

export async function requirePermission<R extends Resource>(
  request: NextRequest,
  resource: R,
  action: Action<R>
): Promise<{ ok: true; user: AuthUser } | { ok: false; response: NextResponse }> {
  const result = await requireAuth(request)
  if (!result.ok) return result

  if (!hasPermission(result.user.role as Role, resource, action)) {
    return { ok: false, response: forbidden() }
  }
  return result
}
