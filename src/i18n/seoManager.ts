import { SUPPORTED_LANGS, SupportedLang, LANG_LABELS, TRANSLATIONS } from './translations';

export const CANONICAL_ORIGIN = 'https://bastelar.com/de/grunderwerbsteuer';

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  return Boolean(value && (SUPPORTED_LANGS as readonly string[]).includes(value));
}

export function getCanonicalUrlForLang(lang: SupportedLang): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function detectInitialLanguage(storageKey = 'grunderwerbcue_lang_v1'): SupportedLang {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase().slice(0, 2);
  if (isSupportedLang(queryLang)) {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  const navLang = (window.navigator.language || 'en').toLowerCase().slice(0, 2);
  if (isSupportedLang(navLang)) {
    return navLang;
  }

  return 'en';
}

function upsertMeta(selector: string, attrs: Record<string, string>): void {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(selector: string, attrs: Record<string, string>): void {
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

export function syncHeadSeo(lang: SupportedLang): void {
  if (typeof document === 'undefined') return;

  const t = TRANSLATIONS[lang];
  const canonicalUrl = getCanonicalUrlForLang(lang);
  const dir = LANG_LABELS[lang].dir;

  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = t.seoTitle;

  upsertMeta('meta[name="description"]', { name: 'description', content: t.seoDescription });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: t.seoTitle });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: t.seoDescription });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: t.seoTitle });
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: t.seoDescription });

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
  upsertLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: `${CANONICAL_ORIGIN}/`,
  });

  for (const code of SUPPORTED_LANGS) {
    upsertLink(`link[rel="alternate"][hreflang="${code}"]`, {
      rel: 'alternate',
      hreflang: code,
      href: getCanonicalUrlForLang(code),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': canonicalUrl,
        name: 'GrunderwerbCue',
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        description: t.seoDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'HowTo',
        name: t.heroTitle,
        description: t.heroSubtitle,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: t.purchasePriceLabel,
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: t.bundeslandLabel,
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: `${t.notarLabel} & ${t.maklerLabel}`,
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: t.tableTitle,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('grunderwerbcue-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'grunderwerbcue-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
