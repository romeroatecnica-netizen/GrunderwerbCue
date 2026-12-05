import { RotateCcw } from 'lucide-react';
import { BUNDESLAENDER, BUNDESLAND_MAP, BundeslandCode } from '../data/bundeslaender';
import { SupportedLang, TranslationBundle } from '../i18n/translations';
import { formatEuro, formatPct } from '../utils/formatters';
import {
  CalculatorState,
  PRESET_SCENARIOS,
  computeAnnualGrundsteuer,
  getEffectiveTaxRatePct,
} from '../utils/grunderwerbEngine';

interface CalculatorPanelProps {
  state: CalculatorState;
  onChange: (updater: (prev: CalculatorState) => CalculatorState) => void;
  lang: SupportedLang;
  t: TranslationBundle;
}

export function CalculatorPanel({ state, onChange, lang, t }: CalculatorPanelProps) {
  const activeInfo = BUNDESLAND_MAP[state.bundeslandCode];
  const activeRate = getEffectiveTaxRatePct(state, state.bundeslandCode);
  const isCustomRate = Math.abs(activeRate - activeInfo.taxRatePct) > 0.001;
  const computedGrundsteuer = computeAnnualGrundsteuer(state);

  const handleStateSelect = (code: BundeslandCode) => {
    onChange((prev) => ({
      ...prev,
      bundeslandCode: code,
    }));
  };

  const handleCustomRateChange = (val: string) => {
    const parsed = Number(val);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(15, Math.max(0, Math.round(parsed * 100) / 100));
    onChange((prev) => ({
      ...prev,
      customRates: {
        ...prev.customRates,
        [prev.bundeslandCode]: clamped,
      },
    }));
  };

  const handleResetRate = () => {
    onChange((prev) => {
      const nextCustom = { ...prev.customRates };
      delete nextCustom[prev.bundeslandCode];
      return { ...prev, customRates: nextCustom };
    });
  };

  return (
    <section
      aria-label={t.navCalculator}
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 print-clean-card"
    >
      {/* Presets */}
      <div className="no-print mb-6 border-b border-slate-100 pb-5">
        <div className="mb-2.5 text-xs font-semibold text-slate-500">{t.presetsLabel}</div>
        <div className="flex flex-wrap gap-2">
          {PRESET_SCENARIOS.map((preset) => {
            const isMatching =
              state.purchasePrice === preset.state.purchasePrice &&
              state.bundeslandCode === preset.state.bundeslandCode &&
              state.maklerPct === preset.state.maklerPct;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    ...preset.state,
                    customRates: {},
                  }))
                }
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMatching
                    ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {t[preset.labelKey]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {/* Purchase Price */}
        <div>
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <label htmlFor="purchase-price-input" className="text-sm font-semibold text-slate-800">
              {t.purchasePriceLabel}
            </label>
            <span className="text-base font-bold text-[#1E40AF] tabular-nums">
              {formatEuro(state.purchasePrice, lang)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                €
              </span>
              <input
                id="purchase-price-input"
                type="number"
                min={10000}
                max={100000000}
                step={5000}
                value={state.purchasePrice}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  onChange((prev) => ({ ...prev, purchasePrice: v }));
                }}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-7 pe-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <input
            type="range"
            aria-label={t.purchasePriceLabel}
            min={50000}
            max={2000000}
            step={10000}
            value={Math.min(2000000, Math.max(50000, state.purchasePrice))}
            onChange={(e) => {
              const v = Number(e.target.value);
              onChange((prev) => ({ ...prev, purchasePrice: v }));
            }}
            className="no-print mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#1E40AF]"
          />
          <div className="no-print mt-1 flex justify-between text-[11px] text-slate-400 tabular-nums">
            <span>€50,000</span>
            <span>€500,000</span>
            <span>€1,000,000</span>
            <span>€2,000,000</span>
          </div>
        </div>

        {/* Bundesland & Compare Bundesland */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bundesland-select" className="mb-1.5 block text-sm font-semibold text-slate-800">
              {t.bundeslandLabel}
            </label>
            <select
              id="bundesland-select"
              value={state.bundeslandCode}
              onChange={(e) => handleStateSelect(e.target.value as BundeslandCode)}
              className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none cursor-pointer"
            >
              {BUNDESLAENDER.map((bl) => (
                <option key={bl.code} value={bl.code}>
                  {bl.nameDe} {lang !== 'de' && bl.nameEn !== bl.nameDe ? `(${bl.nameEn})` : ''} — {bl.taxRatePct.toFixed(1)}%
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="compare-select" className="mb-1.5 block text-sm font-semibold text-slate-800">
              {t.compareBundeslandLabel}
            </label>
            <select
              id="compare-select"
              value={state.compareBundeslandCode}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, compareBundeslandCode: e.target.value as BundeslandCode }))
              }
              className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none cursor-pointer"
            >
              {BUNDESLAENDER.map((bl) => (
                <option key={bl.code} value={bl.code}>
                  {bl.nameDe} ({bl.code}) — {bl.taxRatePct.toFixed(1)}%
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Editable/Auditable Grunderwerbsteuer Rate */}
        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-slate-700">
                {t.taxRateLabel}: {activeInfo.nameDe} ({activeInfo.code})
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                {t.officialRateNote}: {formatPct(activeInfo.taxRatePct, lang, 1)}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-24">
                <input
                  id="tax-rate-override"
                  type="number"
                  min={0}
                  max={15}
                  step={0.1}
                  aria-label={t.editTaxRate}
                  value={activeRate}
                  onChange={(e) => handleCustomRateChange(e.target.value)}
                  className="w-full rounded-md border border-slate-200 bg-white py-1.5 ps-2.5 pe-6 text-end text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:outline-none"
                />
                <span className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  %
                </span>
              </div>
              {isCustomRate && (
                <button
                  type="button"
                  onClick={handleResetRate}
                  title={t.resetRate}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  {t.resetRate}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Notar & Grundbuch + Maklerprovision */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="notar-input" className="text-sm font-semibold text-slate-800">
                {t.notarLabel}
              </label>
              <div className="no-print inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, notarMode: 'percent' }))}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    state.notarMode === 'percent' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.notarModePct}
                </button>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, notarMode: 'amount' }))}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    state.notarMode === 'amount' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.notarModeEur}
                </button>
              </div>
            </div>

            {state.notarMode === 'percent' ? (
              <div className="relative">
                <input
                  id="notar-input"
                  type="number"
                  min={0}
                  max={10}
                  step={0.1}
                  value={state.notarGrundbuchPct}
                  onChange={(e) => {
                    const v = Math.max(0, Math.min(10, Number(e.target.value) || 0));
                    onChange((prev) => ({
                      ...prev,
                      notarGrundbuchPct: v,
                      notarGrundbuchAmount: Math.round(prev.purchasePrice * (v / 100)),
                    }));
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-3 pe-8 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
                />
                <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  %
                </span>
              </div>
            ) : (
              <div className="relative">
                <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                  €
                </span>
                <input
                  id="notar-input"
                  type="number"
                  min={0}
                  max={2000000}
                  step={250}
                  value={state.notarGrundbuchAmount}
                  onChange={(e) => {
                    const v = Math.max(0, Number(e.target.value) || 0);
                    onChange((prev) => ({ ...prev, notarGrundbuchAmount: v }));
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-7 pe-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="makler-input" className="text-sm font-semibold text-slate-800">
                {t.maklerLabel}
              </label>
              <div className="no-print inline-flex gap-1">
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, maklerPct: 0 }))}
                  className={`rounded border px-2 py-0.5 text-[11px] font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    state.maklerPct === 0
                      ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t.maklerDirectSale}
                </button>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, maklerPct: 3.57 }))}
                  className={`rounded border px-2 py-0.5 text-[11px] font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    Math.abs(state.maklerPct - 3.57) < 0.01
                      ? 'border-[#1E40AF] bg-blue-50 text-[#1E40AF]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t.maklerStandardSplit}
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                id="makler-input"
                type="number"
                min={0}
                max={15}
                step={0.01}
                value={state.maklerPct}
                onChange={(e) => {
                  const v = Math.max(0, Math.min(15, Number(e.target.value) || 0));
                  onChange((prev) => ({ ...prev, maklerPct: v }));
                }}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-3 pe-8 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
              <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                %
              </span>
            </div>
          </div>
        </div>

        {/* Grundsteuer & Eigenkapital */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="grundsteuer-input" className="text-sm font-semibold text-slate-800">
                {t.grundsteuerLabel}
              </label>
              <div className="no-print inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, grundsteuerMode: 'direct' }))}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    state.grundsteuerMode === 'direct' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.grundsteuerModeDirect}
                </button>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, grundsteuerMode: 'hebesatz' }))}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                    state.grundsteuerMode === 'hebesatz' ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.grundsteuerModeHebesatz}
                </button>
              </div>
            </div>

            {state.grundsteuerMode === 'direct' ? (
              <div className="relative">
                <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                  €
                </span>
                <input
                  id="grundsteuer-input"
                  type="number"
                  min={0}
                  max={100000}
                  step={20}
                  value={state.estimatedAnnualGrundsteuer}
                  onChange={(e) => {
                    const v = Math.max(0, Number(e.target.value) || 0);
                    onChange((prev) => ({ ...prev, estimatedAnnualGrundsteuer: v }));
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-7 pe-16 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
                />
                <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  {t.grundsteuerPerYear}
                </span>
              </div>
            ) : (
              <div className="space-y-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label htmlFor="gs-val" className="block text-[11px] font-medium text-slate-500">
                      {t.grundsteuerValueLabel}
                    </label>
                    <input
                      id="gs-val"
                      type="number"
                      min={0}
                      step={10000}
                      value={state.grundsteuerPropertyValue}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          grundsteuerPropertyValue: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="gs-mess" className="block text-[11px] font-medium text-slate-500">
                      {t.steuermesszahlLabel}
                    </label>
                    <input
                      id="gs-mess"
                      type="number"
                      min={0}
                      max={1}
                      step={0.001}
                      value={state.steuermesszahlPct}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          steuermesszahlPct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="gs-hebe" className="block text-[11px] font-medium text-slate-500">
                      {t.hebesatzLabel}
                    </label>
                    <input
                      id="gs-hebe"
                      type="number"
                      min={0}
                      max={2000}
                      step={10}
                      value={state.hebesatzPct}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          hebesatzPct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold tabular-nums"
                    />
                  </div>
                </div>
                <div className="text-xs font-semibold text-slate-700 tabular-nums">
                  = {formatEuro(computedGrundsteuer, lang)} {t.grundsteuerPerYear}
                </div>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="eigenkapital-input" className="mb-1.5 block text-sm font-semibold text-slate-800">
              {t.eigenkapitalLabel}
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                €
              </span>
              <input
                id="eigenkapital-input"
                type="number"
                min={0}
                max={100000000}
                step={5000}
                value={state.eigenkapital}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  onChange((prev) => ({ ...prev, eigenkapital: v }));
                }}
                className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] py-2.5 ps-7 pe-3 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500">{t.eigenkapitalHint}</p>
          </div>
        </div>

        {/* Local Notes */}
        <div>
          <label htmlFor="scenario-notes" className="mb-1.5 block text-sm font-semibold text-slate-800">
            {t.notesLabel}
          </label>
          <textarea
            id="scenario-notes"
            rows={2}
            maxLength={500}
            value={state.notes}
            onChange={(e) => onChange((prev) => ({ ...prev, notes: e.target.value }))}
            placeholder={t.notesPlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </section>
  );
}
