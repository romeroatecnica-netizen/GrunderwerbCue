import { BundeslandCode } from '../data/bundeslaender';
import { SupportedLang, TranslationBundle } from '../i18n/translations';
import { formatEuro, formatPct } from '../utils/formatters';
import { AcquisitionBreakdown, BundeslandComparisonRow } from '../utils/grunderwerbEngine';

interface VisualChartsProps {
  active: AcquisitionBreakdown;
  rows: BundeslandComparisonRow[];
  onSelectBundesland: (code: BundeslandCode) => void;
  lang: SupportedLang;
  t: TranslationBundle;
}

export function GrunderwerbCueSvg({
  active,
  lang,
  t,
}: {
  active: AcquisitionBreakdown;
  lang: SupportedLang;
  t: TranslationBundle;
}) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 print-clean-card print-break-inside-avoid">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">{t.schematicTitle}</h3>
        <p className="text-xs text-slate-500">{t.schematicSubtitle}</p>
      </div>

      <svg
        viewBox="0 0 860 220"
        className="w-full h-auto"
        role="img"
        aria-label={t.schematicTitle}
      >
        <rect x="0" y="0" width="860" height="220" rx="10" fill="#F8FAFC" />

        {/* Group 1: Upfront */}
        <text x="24" y="28" fontSize="11" fontWeight="700" fill="#475569">
          {t.schematicUpfront}
        </text>

        {/* Box 1: Kaufpreis */}
        <rect x="24" y="44" width="165" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="38" y="68" fontSize="11" fontWeight="600" fill="#64748B">
          Kaufpreis
        </text>
        <text x="38" y="96" fontSize="16" fontWeight="700" fill="#0F172A">
          {formatEuro(active.purchasePrice, lang)}
        </text>
        <text x="38" y="118" fontSize="11" fill="#64748B">
          100.0% Base
        </text>

        <text x="198" y="94" fontSize="18" fontWeight="700" fill="#94A3B8">
          +
        </text>

        {/* Box 2: Grunderwerbsteuer */}
        <rect x="218" y="44" width="165" height="92" rx="8" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
        <text x="232" y="68" fontSize="11" fontWeight="600" fill="#1E40AF">
          Grunderwerbsteuer ({active.bundeslandCode})
        </text>
        <text x="232" y="96" fontSize="16" fontWeight="700" fill="#1E40AF">
          {formatEuro(active.grunderwerbsteuer, lang)}
        </text>
        <text x="232" y="118" fontSize="11" fill="#1E40AF">
          {formatPct(active.taxRatePct, lang, 1)} (3.5%–6.5%)
        </text>

        <text x="392" y="94" fontSize="18" fontWeight="700" fill="#94A3B8">
          +
        </text>

        {/* Box 3: Notar + Makler */}
        <rect x="412" y="44" width="185" height="92" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
        <text x="426" y="68" fontSize="11" fontWeight="600" fill="#B45309">
          Notar, Grundbuch &amp; Makler
        </text>
        <text x="426" y="96" fontSize="16" fontWeight="700" fill="#B45309">
          {formatEuro(active.notarGrundbuch + active.maklerprovision, lang)}
        </text>
        <text x="426" y="118" fontSize="11" fill="#B45309">
          {formatPct(active.notarEffectivePct + active.maklerEffectivePct, lang)}
        </text>

        <text x="607" y="94" fontSize="18" fontWeight="700" fill="#94A3B8">
          =
        </text>

        {/* Box 4: Total Cost */}
        <rect x="628" y="44" width="208" height="92" rx="8" fill="#0F172A" />
        <text x="644" y="68" fontSize="11" fontWeight="600" fill="#94A3B8">
          Gesamtkosten
        </text>
        <text x="644" y="96" fontSize="17" fontWeight="700" fill="#FFFFFF">
          {formatEuro(active.totalPurchaseCost, lang)}
        </text>
        <text x="644" y="118" fontSize="11" fill="#34D399">
          +{formatPct(active.kaufnebenkostenPct, lang)} Nebenkosten
        </text>

        {/* Bottom Recurring Strip */}
        <rect x="24" y="156" width="812" height="44" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <text x="40" y="182" fontSize="12" fontWeight="600" fill="#475569">
          {t.schematicRecurring}: Grundsteuer
        </text>
        <text x="820" y="182" textAnchor="end" fontSize="13" fontWeight="700" fill="#059669">
          {formatEuro(active.annualGrundsteuer, lang)} {t.grundsteuerPerYear} ({formatEuro(active.monthlyGrundsteuer, lang)}{' '}
          {t.grundsteuerPerMonth})
        </text>
      </svg>
    </div>
  );
}

export function VisualCharts({ active, rows, onSelectBundesland, lang, t }: VisualChartsProps) {
  const total = Math.max(1, active.totalPurchaseCost);
  const pricePct = (active.purchasePrice / total) * 100;
  const taxPct = (active.grunderwerbsteuer / total) * 100;
  const notarPct = (active.notarGrundbuch / total) * 100;
  const maklerPct = (active.maklerprovision / total) * 100;

  const sortedByTax = [...rows].sort((a, b) => a.taxRatePct - b.taxRatePct || a.nameDe.localeCompare(b.nameDe));
  const maxTaxEuro = Math.max(...sortedByTax.map((r) => r.grunderwerbsteuer), 1);

  return (
    <section id="visuals" className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900">{t.visualsTitle}</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Composition Stacked Bar SVG */}
        <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-white p-5 print-clean-card print-break-inside-avoid">
          <h3 className="text-base font-bold text-slate-900">{t.chartBreakdownTitle}</h3>
          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {active.nameDe} ({active.bundeslandCode}) · {formatEuro(active.totalPurchaseCost, lang)}
          </p>

          <div className="mt-5">
            <svg viewBox="0 0 400 36" className="w-full h-9 rounded-lg overflow-hidden" role="img" aria-label={t.chartBreakdownTitle}>
              <rect x="0" y="0" width={pricePct * 4} height="36" fill="#0F172A" />
              <rect x={pricePct * 4} y="0" width={taxPct * 4} height="36" fill="#1E40AF" />
              <rect x={(pricePct + taxPct) * 4} y="0" width={notarPct * 4} height="36" fill="#D97706" />
              <rect x={(pricePct + taxPct + notarPct) * 4} y="0" width={maklerPct * 4} height="36" fill="#059669" />
            </svg>
          </div>

          <div className="mt-5 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#0F172A]" aria-hidden="true" />
                <span className="text-slate-700">{t.itemKaufpreis}</span>
              </div>
              <span className="font-semibold text-slate-900 tabular-nums">
                {formatEuro(active.purchasePrice, lang)} ({formatPct(pricePct, lang, 1)})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#1E40AF]" aria-hidden="true" />
                <span className="text-slate-700">{t.itemGrunderwerbsteuer}</span>
              </div>
              <span className="font-semibold text-[#1E40AF] tabular-nums">
                {formatEuro(active.grunderwerbsteuer, lang)} ({formatPct(taxPct, lang, 1)})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#D97706]" aria-hidden="true" />
                <span className="text-slate-700">{t.itemNotarGrundbuch}</span>
              </div>
              <span className="font-semibold text-[#D97706] tabular-nums">
                {formatEuro(active.notarGrundbuch, lang)} ({formatPct(notarPct, lang, 1)})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#059669]" aria-hidden="true" />
                <span className="text-slate-700">{t.itemMaklerprovision}</span>
              </div>
              <span className="font-semibold text-[#059669] tabular-nums">
                {formatEuro(active.maklerprovision, lang)} ({formatPct(maklerPct, lang, 1)})
              </span>
            </div>
          </div>
        </div>

        {/* 16-Bundesländer Bar Chart SVG */}
        <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-white p-5 print-clean-card print-break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900">{t.chartStatesTitle}</h3>
            <span className="text-xs text-slate-500">{t.chartStatesHint}</span>
          </div>

          <div className="mt-4">
            <svg viewBox="0 0 640 320" className="w-full h-auto" role="img" aria-label={t.chartStatesTitle}>
              {sortedByTax.map((row, idx) => {
                const y = idx * 19.5 + 4;
                const barMaxWidth = 340;
                const barWidth = Math.max(8, (row.grunderwerbsteuer / maxTaxEuro) * barMaxWidth);
                const fill = row.isSelected
                  ? '#1E40AF'
                  : row.isCompareTarget
                    ? '#D97706'
                    : row.taxRatePct <= 5.0
                      ? '#059669'
                      : '#94A3B8';

                return (
                  <g
                    key={row.code}
                    onClick={() => onSelectBundesland(row.code)}
                    className="cursor-pointer"
                  >
                    <rect x="0" y={y - 2} width="640" height="17" rx="3" fill={row.isSelected ? '#EFF6FF' : 'transparent'} />
                    <text
                      x="6"
                      y={y + 10}
                      fontSize="10.5"
                      fontWeight={row.isSelected ? '700' : '500'}
                      fill={row.isSelected ? '#1E40AF' : '#334155'}
                    >
                      {row.code} · {row.nameDe}
                    </text>
                    <rect x="175" y={y + 1} width={barWidth} height="11" rx="3" fill={fill} />
                    <text
                      x={182 + barWidth}
                      y={y + 10}
                      fontSize="10"
                      fontWeight="600"
                      fill="#1E293B"
                    >
                      {row.taxRatePct.toFixed(1)}% · {formatEuro(row.grunderwerbsteuer, lang)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Static Schematic */}
      <GrunderwerbCueSvg active={active} lang={lang} t={t} />
    </section>
  );
}
