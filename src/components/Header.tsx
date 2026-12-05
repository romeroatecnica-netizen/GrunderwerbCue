import { Globe } from 'lucide-react';
import { LANG_LABELS, SUPPORTED_LANGS, SupportedLang, TranslationBundle } from '../i18n/translations';

interface HeaderProps {
  lang: SupportedLang;
  onChangeLang: (lang: SupportedLang) => void;
  t: TranslationBundle;
}

export function Header({ lang, onChangeLang, t }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#calculator"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          GrunderwerbCue
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#calculator"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navCalculator}
          </a>
          <a
            href="#visuals"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navVisuals}
          </a>
          <a
            href="#comparison"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navStates}
          </a>
          <a
            href="#guide"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navGuide}
          </a>
          <a
            href="#faq"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.navFaq}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="DE / EN Switch"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('de')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'de'
                  ? 'bg-[#1E40AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              DE
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#1E40AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          <label className="relative flex items-center">
            <span className="sr-only">{t.languageLabel}</span>
            <Globe className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <select
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as SupportedLang)}
              aria-label={t.languageLabel}
              className="h-9 rounded-lg border border-slate-200 bg-white ps-8 pe-3 text-xs font-medium text-slate-700 hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGS.map((code) => (
                <option key={code} value={code}>
                  {LANG_LABELS[code].short} · {LANG_LABELS[code].native}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </header>
  );
}
