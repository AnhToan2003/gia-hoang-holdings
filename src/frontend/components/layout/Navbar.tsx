"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/land",         label: "Mặt bằng" },
  { href: "/services",     label: "Dịch vụ" },
  { href: "/construction", label: "Xây dựng" },
];

const LOCALES = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中" },
];

export function Navbar() {
  const params   = useParams<{ locale: string }>();
  const pathname = usePathname();
  const locale   = params.locale ?? "vi";

  function switchLocale(newLocale: string) {
    // Replace the locale segment in the current path
    const segments = pathname.split("/");
    segments[1] = newLocale;
    return segments.join("/") || `/${newLocale}`;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <Link href={`/${locale}`} className="flex items-center gap-2 text-lg font-bold text-blue-700">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          Gia Nguyen Holdings
        </Link>

        {/* Nav links */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const href    = `/${locale}${link.href}`;
            const active  = pathname.startsWith(href);
            return (
              <Link
                key={link.href}
                href={href}
                className={[
                  "text-sm font-medium transition-colors",
                  active ? "text-blue-700" : "text-gray-600 hover:text-blue-700",
                ].join(" ")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Locale switcher */}
        <div className="flex items-center gap-1">
          {LOCALES.map((l) => (
            <Link
              key={l.code}
              href={switchLocale(l.code)}
              className={[
                "rounded px-2 py-1 text-xs font-medium transition-colors",
                locale === l.code
                  ? "bg-blue-600 text-white"
                  : "text-gray-500 hover:bg-gray-100",
              ].join(" ")}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
