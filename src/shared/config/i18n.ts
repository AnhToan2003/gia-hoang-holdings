export const locales = ["vi", "en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
