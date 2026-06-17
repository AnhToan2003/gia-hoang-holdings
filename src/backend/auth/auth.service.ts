import { hash, compare } from 'bcryptjs'
import { SignJWT, jwtVerify } from 'jose'
import type { JWTPayload, AuthTokens, AuthSession } from './auth.types'
import { Role } from './auth.types'
import { UserRepository } from '@/src/backend/repositories/user.repository'

const SECRET  = process.env.JWT_SECRET     ?? 'dev-fallback'
const EXPIRY  = process.env.JWT_EXPIRY     ?? '7d'
const REFRESH = process.env.REFRESH_EXPIRY ?? '30d'
const ROUNDS  = Number(process.env.BCRYPT_ROUNDS ?? '12')

function secretKey(): Uint8Array {
  return new TextEncoder().encode(SECRET)
}

async function sign(payload: Record<string, unknown>, expiresIn: string): Promise<string> {
  const { sub, ...claims } = payload
  const builder = new SignJWT(claims)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
  if (typeof sub === 'string') builder.setSubject(sub)
  return builder.sign(secretKey())
}

async function verify(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey())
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

export const AuthService = {
  async login(email: string, password: string): Promise<AuthSession | null> {
    const user = await UserRepository.findByEmail(email)
    if (!user || user.isDeleted) return null

    const valid = await compare(password, user.password)
    if (!valid) return null

    const jwtPayload: JWTPayload = { sub: user.id, email: user.email, role: user.role as Role }
    const [accessToken, refreshToken] = await Promise.all([
      sign({ sub: jwtPayload.sub, email: jwtPayload.email, role: jwtPayload.role }, EXPIRY),
      sign({ sub: jwtPayload.sub }, REFRESH),
    ])

    return {
      user:   { id: user.id, email: user.email, role: user.role as Role },
      tokens: { accessToken, refreshToken },
    }
  },

  async refresh(refreshToken: string): Promise<AuthTokens | null> {
    const payload = await verify(refreshToken)
    if (!payload) return null

    const user = await UserRepository.findById(payload.sub)
    if (!user || user.isDeleted) return null

    const newPayload: JWTPayload = { sub: user.id, email: user.email, role: user.role as Role }
    const [accessToken, newRefresh] = await Promise.all([
      sign({ sub: newPayload.sub, email: newPayload.email, role: newPayload.role }, EXPIRY),
      sign({ sub: newPayload.sub }, REFRESH),
    ])
    return { accessToken, refreshToken: newRefresh }
  },

  async verifyAccessToken(token: string): Promise<JWTPayload | null> {
    return verify(token)
  },

  async hashPassword(plain: string): Promise<string> {
    return hash(plain, ROUNDS)
  },
}
