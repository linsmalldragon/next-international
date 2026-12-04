import type { BaseLocale } from 'international-types';

export function flattenLocale<Locale extends BaseLocale>(locale: Record<string, unknown>, prefix = ''): Locale {
  const entries: [string, string][] = [];

  function collect(messages: Record<string, unknown>, path: string) {
    for (const [name, value] of Object.entries(messages)) {
      const key = path + name;
      if (typeof value === 'string') {
        entries.push([key, value]);
      } else {
        collect(value as Record<string, unknown>, `${key}.`);
      }
    }
  }

  collect(locale, prefix);
  return Object.fromEntries(entries) as Locale;
}
