import { useEffect, useMemo, useState } from 'react';
import { ActionToolbar } from './components/ActionToolbar';
import { CalculatorPanel } from './components/CalculatorPanel';
import { ComparisonTable } from './components/ComparisonTable';
import { CostSummaryKpis } from './components/CostSummaryKpis';
import { EditorialGuide } from './components/EditorialGuide';
import { Header } from './components/Header';
import { VisualCharts } from './components/VisualCharts';
import { detectInitialLanguage, syncHeadSeo } from './i18n/seoManager';
import { SupportedLang, TRANSLATIONS } from './i18n/translations';
import {
  CalculatorState,
  DEFAULT_CALCULATOR_STATE,
  calculateAcquisitionCosts,
  compareAllBundeslaender,
  decodeShareState,
  sanitizeCalculatorState,
} from './utils/grunderwerbEngine';

const STATE_STORAGE_KEY = 'grunderwerbcue_state_v1';
const LANG_STORAGE_KEY = 'grunderwerbcue_lang_v1';

function loadInitialCalculatorState(): CalculatorState {
  if (typeof window === 'undefined') return { ...DEFAULT_CALCULATOR_STATE };

  if (window.location.hash && window.location.hash.startsWith('#k=')) {
    const decoded = decodeShareState(window.location.hash);
    if (decoded) return decoded;
  }

  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    if (raw) {
      return sanitizeCalculatorState(JSON.parse(raw));
    }
  } catch {
    // Ignore storage read errors
  }

  return { ...DEFAULT_CALCULATOR_STATE };
}

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLanguage(LANG_STORAGE_KEY));
  const [calcState, setCalcState] = useState<CalculatorState>(() => loadInitialCalculatorState());

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    syncHeadSeo(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(calcState));
    } catch {
      // Ignore storage write errors
    }
  }, [calcState]);

  const activeBreakdown = useMemo(
    () => calculateAcquisitionCosts(calcState, calcState.bundeslandCode),
    [calcState]
  );

  const compareBreakdown = useMemo(
    () => calculateAcquisitionCosts(calcState, calcState.compareBundeslandCode),
    [calcState]
  );

  const allRows = useMemo(() => compareAllBundeslaender(calcState), [calcState]);

  const handleSelectBundesland = (code: CalculatorState['bundeslandCode']) => {
    setCalcState((prev) => ({ ...prev, bundeslandCode: code }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header lang={lang} onChangeLang={setLang} t={t} />

      <main className="mx-auto max-w-[1280px] space-y-8 px-4 py-7 sm:px-6 lg:py-9 print-full-width">
        {/* Print-only Header */}
        <div className="hidden print-only border-b border-slate-300 pb-3 mb-4">
          <div className="text-lg font-bold text-slate-900">{t.printSummaryHeader}</div>
          <div className="text-xs text-slate-600">{new Date().toLocaleDateString()}</div>
        </div>

        {/* Hero Heading */}
        <section id="calculator" className="space-y-2.5">
          <p className="text-xs font-medium text-slate-500">{t.heroEyebrow}</p>
          <h1 className="max-w-4xl text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl text-balance">
            {t.heroTitle}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.heroSubtitle}
          </p>
        </section>

        {/* Action Toolbar */}
        <ActionToolbar
          state={calcState}
          active={activeBreakdown}
          onReplaceState={setCalcState}
          lang={lang}
          t={t}
        />

        {/* Primary Calculator & KPI Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6">
            <CalculatorPanel
              state={calcState}
              onChange={setCalcState}
              lang={lang}
              t={t}
            />
          </div>

          <div className="lg:col-span-6">
            <CostSummaryKpis
              active={activeBreakdown}
              compare={compareBreakdown}
              lang={lang}
              t={t}
            />
          </div>
        </div>

        {/* Visual Charts & Static Schematic */}
        <VisualCharts
          active={activeBreakdown}
          rows={allRows}
          onSelectBundesland={handleSelectBundesland}
          lang={lang}
          t={t}
        />

        {/* 16 Bundesländer Comparison Table */}
        <ComparisonTable
          rows={allRows}
          selectedCode={calcState.bundeslandCode}
          compareCode={calcState.compareBundeslandCode}
          onSelectBundesland={handleSelectBundesland}
          lang={lang}
          t={t}
        />

        {/* Editorial Guide, FAQ, Disclaimer */}
        <EditorialGuide t={t} />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <span>{t.footerCopyright}</span>
          <span>https://bastelar.com/de/grunderwerbsteuer/</span>
        </div>
      </footer>
    </div>
  );
}
