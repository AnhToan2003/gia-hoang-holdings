# AI Rules — Gia Nguyen Holdings

## Context
This is a production-grade real estate SaaS platform. AI assistance must follow strict rules.

## Architecture Rules
- 4-layer: frontend / backend / shared / ai
- Backend has api / services / repositories / validators / auth / search / admin
- Frontend has components / hooks / styles
- Shared has types / config / lib / seo / database
- NEVER create files outside these layers without permission

## Database Rules
- Prisma ORM only
- Singleton via `src/shared/database/prisma.ts`
- Never hardcode connection strings
- Always use `env("DATABASE_URL")`

## Auth Rules
- JWT via jose (HS256)
- Passwords via bcryptjs (12 rounds)
- Access token: 7d, Refresh token: 30d
- RBAC: ADMIN > AGENT > USER
- Tokens stored in httpOnly cookies for admin
- API routes check Authorization header OR adminToken cookie

## Code Rules
- TypeScript strict mode — zero errors
- No any types except unavoidable casts
- Reuse existing services/repositories — never duplicate logic
- Minimal diff principle: change only what is required
- No placeholder values in production code

## Phase Rules
- Work phase by phase — never skip ahead
- After each phase: run `npx tsc --noEmit`
- Update CLAUDE_WORKFLOW.md after each phase
- Stop and report before next phase
