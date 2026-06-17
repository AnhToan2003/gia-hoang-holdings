# UI Rules — Gia Nguyen Holdings

## Stack
- Tailwind CSS v4
- No UI library — custom components only
- Component location: `src/frontend/components/`
  - `ui/` — atomic (Button, Badge, Card, Input, SearchBar, FilterPanel)
  - `layout/` — Navbar, PageHeader, LogoutButton
  - `sections/` — LandCard, ServiceCard, ConstructionCard
  - `admin/` — DeleteLandButton and other admin-specific

## Design System
- Primary: blue-600
- Danger: red-600
- Text primary: gray-900
- Text secondary: gray-500/600
- Background: gray-50
- Card: white with `border border-gray-200 rounded-xl shadow-sm`
- Hover: `hover:shadow-md` on cards

## Badge Variants
- green: status available
- yellow: status reserved
- gray: status leased
- blue: purpose tags

## Forms
- Input: `rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1`
- Button: `rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50`
- Error: `rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700`

## Responsive
- Mobile-first
- Sidebar filters: `hidden lg:block`
- Grid: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-3`

## Client vs Server
- Data fetching: Server Components
- Interactivity: `'use client'` only where needed
- Never fetch data in client components if server component can do it
