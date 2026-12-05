import { SupportedLang } from '../i18n/translations';

const LOCALE_MAP: Record<SupportedLang, string> = {
  en: 'en-US',
  de: 'de-DE',
  es: 'es-ES',
  fr: 'fr-FR',
  pt: 'pt-PT',
  ar: 'ar-EG',
  hi: 'en-IN',
  ru: 'ru-RU',
  zh: 'zh-CN',
  ja: 'ja-JP',
};

export function formatEuro(amount: number, lang: SupportedLang): string {
  return new Intl.NumberFormat(LOCALE_MAP[lang], {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatSignedEuro(amount: number, lang: SupportedLang): string {
  const rounded = Math.round(amount);
  if (rounded === 0) return formatEuro(0, lang);
  const absFormatted = formatEuro(Math.abs(rounded), lang);
  return rounded > 0 ? `+${absFormatted}` : `-${absFormatted}`;
}

export function formatPct(pct: number, lang: SupportedLang, decimals = 2): string {
  return new Intl.NumberFormat(LOCALE_MAP[lang], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(pct) + '%';
}
