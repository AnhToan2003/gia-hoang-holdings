# Performance Rules — Gia Nguyen Holdings

## Rendering Strategy
- Default: React Server Components (RSC)
- Client components: only for interactivity (forms, modals, toggles)
- No unnecessary `'use client'` — check if state/events are needed

## Data Fetching
- Use service layer directly in server components (no API round-trip)
- Parallel fetches with `Promise.all` where possible
- Paginate all list queries (default pageSize: 10-20)

## Database
- Prisma connection pooling via singleton pattern
- Use `$transaction` for multi-query atomicity
- Add `where: { isDeleted: false }` to all queries
- Soft delete only — never hard delete in production

## Caching
- Redis cache (optional) via `src/backend/search/search.cache.ts`
- Invalidate on write: `cacheDelete` in admin.repository.ts
- TTL: search=60s, listing=300s, detail=600s
- Cache is non-fatal: failures are silently ignored

## Bundle
- Keep `'use client'` components minimal
- No large third-party libraries without justification
- Tree-shakeable imports only

## Images
- Next.js `<Image>` with explicit width/height
- Lazy loading by default
- Use WebP format in production

## Build Targets
- `npm run build` must succeed with 0 errors
- `npx tsc --noEmit` must return 0 errors
- No `any` type bypasses in production code
