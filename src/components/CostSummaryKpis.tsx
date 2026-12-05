import { CheckCircle2, AlertTriangle, Scale } from 'lucide-react';
import { SupportedLang, TranslationBundle } from '../i18n/translations';
import { formatEuro, formatPct, formatSignedEuro } from '../utils/formatters';
import { AcquisitionBreakdown } from '../utils/grunderwerbEngine';

interface CostSummaryKpisProps {
  active: AcquisitionBreakdown;
  compare: AcquisitionBreakdown;
  lang: SupportedLang;
  t: TranslationBundle;
}

export function CostSummaryKpis({ active, compare, lang, t }: CostSummaryKpisProps) {
  const deltaVsCompare = active.totalPurchaseCost - compare.totalPurchaseCost;
  const isSavings = deltaVsCompare < 0;
  const isHigher = deltaVsCompare > 0;

  return (
    <div className="space-y-5">
      {/* 4 KPI Strip */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 print-clean-card">
          <div className="text-xs font-medium text-slate-500">{t.kpiTotalCost}</div>
          <div className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {formatEuro(active.totalPurchaseCost, lang)}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {active.nameDe} ({active.bundeslandCode}) · +{formatPct(active.kaufnebenkostenPct, lang)}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 print-clean-card">
          <div className="text-xs font-medium text-slate-500">{t.kpiKaufnebenkosten}</div>
          <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#D97706] tabular-nums">
            {formatEuro(active.totalKaufnebenkosten, lang)}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatPct(active.kaufnebenkostenPct, lang)} {t.itemKaufpreis}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 print-clean-card">
          <div className="text-xs font-medium text-slate-500">
            {t.kpiGrunderwerbsteuer} ({active.bundeslandCode})
          </div>
          <div className="mt-1.5 text-2xl font-bold tracking-tight text-[#1E40AF] tabular-nums">
            {formatEuro(active.grunderwerbsteuer, lang)}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatPct(active.taxRatePct, lang, 1)} × {formatEuro(active.purchasePrice, lang)}
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 print-clean-card">
          <div className="text-xs font-medium text-slate-500">
            {t.kpiStateDelta} ({compare.bundeslandCode})
          </div>
          <div
            className={`mt-1.5 text-2xl font-bold tracking-tight tabular-nums ${
              isSavings ? 'text-[#059669]' : isHigher ? 'text-[#D97706]' : 'text-slate-700'
            }`}
          >
            {formatSignedEuro(deltaVsCompare, lang)}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs font-medium">
            {isSavings ? (
              <span className="inline-flex items-center gap-1 text-[#059669]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.kpiSavingsLabel} vs {compare.nameDe} ({formatPct(compare.taxRatePct, lang, 1)})
              </span>
            ) : isHigher ? (
              <span className="inline-flex items-center gap-1 text-[#D97706]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {t.kpiSurchargeLabel} vs {compare.nameDe} ({formatPct(compare.taxRatePct, lang, 1)})
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                {t.kpiSameRateLabel} ({compare.nameDe})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Itemized Ledger */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 print-clean-card print-break-inside-avoid">
        <h2 className="text-base font-bold text-slate-900">{t.breakdownTitle}</h2>

        <dl className="mt-4 divide-y divide-slate-100 text-sm">
          <div className="flex items-center justify-between py-2.5 gap-4">
            <dt className="text-slate-600">{t.itemKaufpreis}</dt>
            <dd className="font-semibold text-slate-900 tabular-nums">{formatEuro(active.purchasePrice, lang)}</dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-4">
            <dt className="text-slate-600">
              {t.itemGrunderwerbsteuer}{' '}
              <span className="text-xs text-slate-400 tabular-nums">({formatPct(active.taxRatePct, lang, 1)})</span>
            </dt>
            <dd className="font-semibold text-[#1E40AF] tabular-nums">{formatEuro(active.grunderwerbsteuer, lang)}</dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-4">
            <dt className="text-slate-600">
              {t.itemNotarGrundbuch}{' '}
              <span className="text-xs text-slate-400 tabular-nums">({formatPct(active.notarEffectivePct, lang)})</span>
            </dt>
            <dd className="font-semibold text-slate-900 tabular-nums">{formatEuro(active.notarGrundbuch, lang)}</dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-4">
            <dt className="text-slate-600">
              {t.itemMaklerprovision}{' '}
              <span className="text-xs text-slate-400 tabular-nums">({formatPct(active.maklerEffectivePct, lang)})</span>
            </dt>
            <dd className="font-semibold text-slate-900 tabular-nums">{formatEuro(active.maklerprovision, lang)}</dd>
          </div>
          <div className="flex items-center justify-between bg-[#F8FAFC] px-2.5 py-2.5 gap-4 rounded-md">
            <dt className="font-semibold text-slate-800">
              {t.itemTotalNebenkosten}{' '}
              <span className="text-xs font-normal text-slate-500 tabular-nums">
                ({formatPct(active.kaufnebenkostenPct, lang)})
              </span>
            </dt>
            <dd className="font-bold text-[#D97706] tabular-nums">{formatEuro(active.totalKaufnebenkosten, lang)}</dd>
          </div>
          <div className="flex items-center justify-between pt-3 pb-2 gap-4">
            <dt className="text-base font-bold text-slate-900">{t.itemTotalAcquisition}</dt>
            <dd className="text-lg font-extrabold text-slate-900 tabular-nums">
              {formatEuro(active.totalPurchaseCost, lang)}
            </dd>
          </div>
        </dl>

        {/* Separated Recurring Grundsteuer */}
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-slate-200 pt-3 text-sm gap-4">
          <span className="text-slate-600">{t.itemAnnualGrundsteuer}</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {formatEuro(active.annualGrundsteuer, lang)} {t.grundsteuerPerYear}{' '}
            <span className="text-xs font-normal text-slate-500">
              ({formatEuro(active.monthlyGrundsteuer, lang)} {t.grundsteuerPerMonth})
            </span>
          </span>
        </div>
      </div>

      {/* Eigenkapital & Financing Summary */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 print-clean-card print-break-inside-avoid">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-sm font-bold text-slate-900">{t.equitySummaryTitle}</h3>
          {active.cashCoveredKaufnebenkosten ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.equityCoversFees}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D97706]">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              {t.equityShortfall}: {formatEuro(active.cashShortfallForFees, lang)}
            </span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-4 border-t border-slate-100 pt-3 text-sm">
          <div>
            <div className="text-xs text-slate-500">{t.remainingForPriceLabel}</div>
            <div className="mt-0.5 text-base font-bold text-[#059669] tabular-nums">
              {formatEuro(active.remainingEquityAfterFees, lang)}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">{t.financingNeededLabel}</div>
            <div className="mt-0.5 text-base font-bold text-slate-900 tabular-nums">
              {formatEuro(active.financingNeeded, lang)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
