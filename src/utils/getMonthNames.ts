import type { MonthName } from '../types';
import { MONTHS_IN_YEAR } from '../constants';

const cache = new Map<string, MonthName[]>();

const getValidLocale = (locale?: string): string | undefined => {
  if (typeof locale !== 'string') return undefined;

  const trimmed = locale.trim();

  if (!trimmed) return undefined;

  try {
    const [canonicalLocale] = Intl.getCanonicalLocales(trimmed);

    return Intl.DateTimeFormat.supportedLocalesOf([canonicalLocale]).length > 0
      ? canonicalLocale
      : undefined;
  } catch {
    return undefined;
  }
};

const getMonthNames = (locale?: string): MonthName[] => {
  const validLocale = getValidLocale(locale);

  const cacheKey = validLocale ?? 'default_locale_key';
  const cached = cache.get(cacheKey);

  if (cached) return cached;

  const monthNames: MonthName[] = [];

  // Дата месяца и форматирование по UTC (из-за разных таймзон локалей - пользователя и форматтера)
  // Пример: интерфейс ru-RU, а форматирование в America/Los_Angeles -> March может стать February
  const longFormatter = new Intl.DateTimeFormat(validLocale, { month: 'long', timeZone: 'UTC' });
  const shortFormatter = new Intl.DateTimeFormat(validLocale, {
    month: 'short',
    timeZone: 'UTC',
  });

  for (let i = 0; i < MONTHS_IN_YEAR; i++) {
    const date = new Date(Date.UTC(1970, i, 1));

    monthNames.push({
      month: i,
      name: longFormatter.format(date),
      shortName: shortFormatter.format(date),
    });
  }

  cache.set(cacheKey, monthNames);

  return monthNames;
};

export default getMonthNames;
