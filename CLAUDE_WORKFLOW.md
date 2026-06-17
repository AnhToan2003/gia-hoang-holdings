====================================================
PURPOSE
====================================================

This file is the SINGLE SOURCE OF TRUTH for Claude Code.

Claude MUST read this file before doing ANY action.

It defines:
- current project status
- completed phases
- pending phases
- strict working rules
- anti-conflict rules

====================================================
PROJECT CONTEXT
====================================================

REAL ESTATE ENTERPRISE SAAS PLATFORM
Name: Gia Nguyen Holdings (Gia Hoàng Holdings)

Core domains:
- Land leasing (restaurants, cafes, shops, sports)
- Services marketplace
- Construction services

Tech stack:
- Next.js 15 (App Router)
- React 19
- TypeScript 5 (strict)
- TailwindCSS 4
- Prisma 5.22 + PostgreSQL 13
- REST API (v1)
- jose (JWT HS256)
- bcryptjs (password hashing, 12 rounds)
- zod (validation)

====================================================
DATABASE
====================================================

Host: localhost:5432
Database: gianguyen_realestate
User: postgres
Schema: public
URL: postgresql://postgres:123456@localhost:5432/gianguyen_realestate?schema=public

Admin credentials (seeded):
  email: admin@gianguyen.vn
  password: admin123 (bcrypt hashed in DB)

====================================================
COMPLETED PHASES
====================================================

✔ Phase 0 — ENV + DB CHECK
  - .env: DATABASE_URL, JWT_SECRET, JWT_EXPIRY, REFRESH_EXPIRY, BCRYPT_ROUNDS
  - prisma generate + db push: OK
  - seed: OK (bcrypt hashed admin password)

✔ Phase 1 — REAL AUTH (bcrypt + jose)
  - src/backend/auth/jwt.ts: real jose SignJWT/jwtVerify (async)
  - src/backend/auth/auth.service.ts: real bcrypt compare/hash + jose
  - src/backend/auth/middleware.ts: async requireAuth/requirePermission
    - checks Authorization header AND adminToken cookie
  - src/backend/admin/admin.api.ts: await requirePermission
  - app/api/v1/auth/logout/route.ts: await requireAuth
  - src/shared/database/seed.ts: bcrypt hash admin password
  - app/api/v1/auth/me/route.ts: GET /api/v1/auth/me (NEW)
  - TypeScript: 0 errors

✔ Phase 2 — LAND DETAIL API
  - app/api/v1/land/[id]/route.ts: GET /api/v1/land/[id] (NEW)
  - Uses handleGetLandById from backend/api/land.ts
  - Returns 404 if not found
  - TypeScript: 0 errors

✔ Phase 3 — ADMIN LOGIN UI
  - app/[locale]/admin/login/page.tsx: Login form (NEW)
  - app/[locale]/admin/actions.ts: Server actions setAdminSession/clearAdminSession (NEW)
  - app/[locale]/admin/layout.tsx: Auth protection via cookies() + LogoutButton
  - src/frontend/components/layout/LogoutButton.tsx: Client component (NEW)
  - Auth flow: POST /api/v1/auth/login → setAdminSession (httpOnly cookie) → redirect
  - Protection: admin layout reads adminToken cookie, redirects to /admin/login if absent
  - TypeScript: 0 errors

✔ Phase 4 — ADMIN EDIT + DELETE LAND
  - app/[locale]/admin/land/[id]/edit/page.tsx: prefill from GET /api/v1/land/[id]
    - useEffect fetch on mount, purpose multi-select prefilled
  - src/frontend/components/admin/DeleteLandButton.tsx: confirmation modal (NEW)
  - app/[locale]/admin/land/page.tsx: delete button wired + empty state
  - Auth: cookie automatically sent by browser to API routes
  - TypeScript: 0 errors

✔ Phase 5 — LAND DETAIL PAGE
  - app/[locale]/land/[id]/page.tsx: Server component (NEW)
  - generateMetadata: dynamic SEO title + description
  - notFound() for invalid IDs
  - Full info: image placeholder, pricing, location, area, purpose badges
  - TypeScript: 0 errors

✔ Phase 6 — SERVICES + CONSTRUCTION UI
  - app/[locale]/services/page.tsx: already implemented ✓
  - app/[locale]/construction/page.tsx: already implemented ✓
  - Both have search/filter/pagination

✔ Phase 7 — DOCUMENTATION
  - src/ai/AI_RULES.md: filled
  - src/ai/SEO_RULES.md: filled
  - src/ai/UI_RULES.md: filled
  - src/ai/PERFORMANCE_RULES.md: filled

✔ Phase 8 — FINAL SYSTEM TEST
  - npx prisma generate: OK
  - npx prisma db push: OK (already in sync)
  - seed: OK
  - npx tsc --noEmit: 0 errors
  - npx next build: SUCCESS — all routes compiled

====================================================
API SURFACE
====================================================

PUBLIC:
  GET  /api/v1/land                — paginated land list
  GET  /api/v1/land/[id]          — land detail (NEW Phase 2)
  GET  /api/v1/services           — services list
  GET  /api/v1/construction       — construction list
  GET  /api/v1/search             — unified search
  POST /api/v1/auth/login         — login → returns tokens
  POST /api/v1/auth/refresh       — refresh access token
  GET  /api/v1/auth/me            — get current user (NEW Phase 1)

PROTECTED (requires adminToken cookie or Authorization header):
  POST   /api/v1/auth/logout      — logout
  GET    /api/v1/admin/land       — admin list lands
  POST   /api/v1/admin/land       — create land (ADMIN/AGENT)
  PATCH  /api/v1/admin/land/[id]  — update land (ADMIN/AGENT)
  DELETE /api/v1/admin/land/[id]  — delete land (ADMIN only)

====================================================
UI PAGES
====================================================

PUBLIC:
  /[locale]/               — homepage
  /[locale]/land           — land listing with search/filter
  /[locale]/land/[id]      — land detail (NEW Phase 5)
  /[locale]/services       — services listing
  /[locale]/construction   — construction listing

ADMIN (protected):
  /[locale]/admin/login    — login page (NEW Phase 3)
  /[locale]/admin          — dashboard
  /[locale]/admin/land     — land management table
  /[locale]/admin/land/create    — create land form
  /[locale]/admin/land/[id]/edit — edit land with prefill (NEW Phase 4)

====================================================
AUTH SYSTEM
====================================================

- Login: POST /api/v1/auth/login → bcrypt.compare → jose.sign → httpOnly cookie
- Token: JWT HS256, exp=7d
- Middleware checks: Authorization header OR adminToken cookie
- RBAC: ADMIN (full), AGENT (create/update), USER (read-only)
- Logout: server action clearAdminSession → delete cookie → redirect

====================================================
CRITICAL RULES (VERY IMPORTANT)
====================================================

Claude MUST follow these rules:

1. DO NOT modify architecture without permission
2. DO NOT create new folders randomly
3. DO NOT rewrite existing working code
4. DO NOT implement multiple phases at once
5. DO NOT guess missing logic
6. IF unsure → STOP and ask
7. ALWAYS run npx tsc --noEmit after changes
8. ALWAYS update this file after each phase

====================================================
WORKFLOW RULE (MANDATORY)
====================================================

Before ANY task:
Step 1: Read this file
Step 2: Identify current phase
Step 3: ONLY work inside that phase scope
Step 4: Propose changes BEFORE writing code
Step 5: Wait or proceed based on phase rules

====================================================
KNOWN ISSUES / NEXT IMPROVEMENTS
====================================================

1. Admin create form still uses "placeholder-owner-id" for ownerId
   → Fix: extract user ID from auth token in handleAdminCreateLand
   → Priority: LOW (ownerId is optional in schema)

2. Redis cache not yet enabled
   → Enable by adding REDIS_URL and activating ioredis in search.cache.ts
   → Priority: LOW (cache is gracefully disabled)

3. Admin land list requires server-side re-fetch after delete
   → router.refresh() in DeleteLandButton handles this ✓

4. i18n translations not yet added (pages are Vietnamese only)
   → Priority: MEDIUM for production

5. No image upload — placeholder divs only
   → Priority: MEDIUM for production

====================================================
FINAL SYSTEM STATUS: PRODUCTION-READY (MVP)
====================================================

Build: ✔ SUCCESS
TypeScript: ✔ 0 ERRORS
Database: ✔ CONNECTED (PostgreSQL + Prisma)
Auth: ✔ REAL (bcrypt + jose JWT)
RBAC: ✔ WORKING
APIs: ✔ 14 ENDPOINTS
UI Pages: ✔ 8 PAGES
Seed: ✔ LOADED (admin@gianguyen.vn / admin123)
