import { SignJWT, jwtVerify } from 'jose'
import type { JWTPayload as AppPayload, AuthUser } from './auth.types'
import { Role } from './auth.types'

export const JWT_SECRET     = process.env.JWT_SECRET     ?? ''
export const JWT_EXPIRY     = process.env.JWT_EXPIRY     ?? '7d'
export const REFRESH_EXPIRY = process.env.REFRESH_EXPIRY ?? '30d'

function getSecret(): Uint8Array {
  const s = JWT_SECRET || 'dev-fallback-secret-change-in-production'
  return new TextEncoder().encode(s)
}

export async function createTokenPair(
  payload: AppPayload
): Promise<{ accessToken: string; refreshToken: string }> {
  const secret = getSecret()
  const [accessToken, refreshToken] = await Promise.all([
    new SignJWT({ email: payload.email, role: payload.role })
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(payload.sub)
      .setIssuedAt()
      .setExpirationTime(JWT_EXPIRY)
      .sign(secret),
    new SignJWT({})
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(payload.sub)
      .setIssuedAt()
      .setExpirationTime(REFRESH_EXPIRY)
      .sign(secret),
  ])
  return { accessToken, refreshToken }
}

export async function verifyToken(token: string): Promise<AppPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret())
    return {
      sub:   payload.sub as string,
      email: (payload as Record<string, unknown>)['email'] as string,
      role:  (payload as Record<string, unknown>)['role'] as Role,
      iat:   payload.iat,
      exp:   payload.exp,
    }
  } catch {
    return null
  }
}

export async function extractUserFromToken(token: string): Promise<AuthUser | null> {
  const payload = await verifyToken(token)
  if (!payload) return null
  return { id: payload.sub, email: payload.email, role: payload.role }
}
