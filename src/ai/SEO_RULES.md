# SEO Rules — Gia Nguyen Holdings

## Metadata
- Every page MUST have `generateMetadata` or `export const metadata`
- Use `buildMetadata()` from `src/shared/seo/metadata.ts`
- Title format: `{Page Title} — Gia Nguyen Holdings`
- Description: max 160 chars, Vietnamese primary
- Canonical URL: always set via `buildMetadata`

## Structured Data
- Homepage: Organization schema via `buildOrganizationSchema()`
- Land detail: use JSON-LD RealEstateListing (future enhancement)
- Inject via `<script type="application/ld+json">` in layout

## i18n SEO
- Locales: vi (default), en, zh
- URL structure: `/{locale}/{path}`
- Use `alternates.canonical` in metadata

## Images
- Always provide `alt` text
- Use Next.js `<Image>` for real images

## Core Web Vitals
- Server Components for initial data fetching
- No client-side data fetching on initial page load
- Avoid layout shift with fixed dimensions on image placeholders
