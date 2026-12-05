import { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { BundeslandCode } from '../data/bundeslaender';
import { SupportedLang, TranslationBundle } from '../i18n/translations';
import { formatEuro, formatPct, formatSignedEuro } from '../utils/formatters';
import { BundeslandComparisonRow } from '../utils/grunderwerbEngine';

interface ComparisonTableProps {
  rows: BundeslandComparisonRow[];
  selectedCode: BundeslandCode;
  compareCode: BundeslandCode;
  onSelectBundesland: (code: BundeslandCode) => void;
  lang: SupportedLang;
  t: TranslationBundle;
}

type SortKey = 'name' | 'taxRatePct' | 'totalPurchaseCost' | 'diffVsCompare';
type TierFilter = 'all' | 'low' | 'mid' | 'high';

export function ComparisonTable({
  rows,
  selectedCode,
  compareCode,
  onSelectBundesland,
  lang,
  t,
}: ComparisonTableProps) {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('taxRatePct');
  const [sortAsc, setSortAsc] = useState(true);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = rows.filter((r) => {
      if (tierFilter === 'low' && r.taxRatePct > 5.0) return false;
      if (tierFilter === 'mid' && (r.taxRatePct < 5.5 || r.taxRatePct > 6.0)) return false;
      if (tierFilter === 'high' && r.taxRatePct < 6.5) return false;
      if (!q) return true;
      return (
        r.nameDe.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.capital.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'name') cmp = a.nameDe.localeCompare(b.nameDe);
      else if (sortKey === 'taxRatePct') cmp = a.taxRatePct - b.taxRatePct || a.nameDe.localeCompare(b.nameDe);
      else if (sortKey === 'totalPurchaseCost') cmp = a.totalPurchaseCost - b.totalPurchaseCost;
      else if (sortKey === 'diffVsCompare') cmp = a.diffVsCompare - b.diffVsCompare;
      return sortAsc ? cmp : -cmp;
    });
  }, [rows, search, tierFilter, sortKey, sortAsc]);

  return (
    <section
      id="comparison"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 print-clean-card"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t.tableTitle}</h2>
          <p className="mt-1 text-sm text-slate-500">{t.tableSubtitle}</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.tableSearchPlaceholder}
              aria-label={t.tableSearchPlaceholder}
              className="h-9 w-52 rounded-lg border border-slate-200 bg-[#F8FAFC] ps-8 pe-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Tax tier filter"
            className="inline-flex rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5 text-xs"
          >
            {(['all', 'low', 'mid', 'high'] as const).map((tier) => {
              const label =
                tier === 'all'
                  ? t.filterAll
                  : tier === 'low'
                    ? t.filterLow
                    : tier === 'mid'
                      ? t.filterMid
                      : t.filterHigh;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tierFilter === tier
                      ? 'bg-white text-[#1E40AF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-slate-200 bg-[#F8FAFC] p-8 text-center">
          <p className="text-sm text-slate-600">{t.emptyFilterTitle}</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setTierFilter('all');
            }}
            className="mt-3 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            {t.emptyFilterReset}
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pe-3 text-start">
                  <button
                    type="button"
                    onClick={() => toggleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                  >
                    {t.colState}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-2.5 px-3 text-end">
                  <button
                    type="button"
                    onClick={() => toggleSort('taxRatePct')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                  >
                    {t.colRate}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-2.5 px-3 text-end">{t.colTransferTax}</th>
                <th className="py-2.5 px-3 text-end">{t.colNotarMakler}</th>
                <th className="py-2.5 px-3 text-end">{t.colTotalFees}</th>
                <th className="py-2.5 px-3 text-end">
                  <button
                    type="button"
                    onClick={() => toggleSort('totalPurchaseCost')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                  >
                    {t.colTotalCost}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-2.5 px-3 text-end">{t.colDiffVsSelected} ({selectedCode})</th>
                <th className="py-2.5 ps-3 text-end">
                  <button
                    type="button"
                    onClick={() => toggleSort('diffVsCompare')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                  >
                    {t.colDiffVsCompare} ({compareCode})
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAndSorted.map((row) => {
                const diffCmp = row.diffVsCompare;
                const diffSel = row.diffVsSelected;
                return (
                  <tr
                    key={row.code}
                    onClick={() => onSelectBundesland(row.code)}
                    className={`cursor-pointer transition-colors ${
                      row.isSelected
                        ? 'bg-blue-50/70'
                        : row.isCompareTarget
                          ? 'bg-amber-50/40 hover:bg-amber-50/70'
                          : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2.5 pe-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">
                          {row.nameDe}
                        </span>
                        <span className="text-xs text-slate-400">
                          {row.code} · {row.capital}
                        </span>
                        {row.isSelected && (
                          <span className="text-[11px] font-bold text-[#1E40AF]">
                            · {t.selectedMarker}
                          </span>
                        )}
                        {row.isCompareTarget && !row.isSelected && (
                          <span className="text-[11px] font-bold text-[#D97706]">
                            · {t.compareMarker}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-end font-semibold text-slate-800 tabular-nums">
                      {formatPct(row.taxRatePct, lang, 1)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-medium text-[#1E40AF] tabular-nums">
                      {formatEuro(row.grunderwerbsteuer, lang)}
                    </td>
                    <td className="py-2.5 px-3 text-end text-slate-600 tabular-nums">
                      {formatEuro(row.notarGrundbuch + row.maklerprovision, lang)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-semibold text-slate-800 tabular-nums">
                      {formatEuro(row.totalKaufnebenkosten, lang)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-bold text-slate-900 tabular-nums">
                      {formatEuro(row.totalPurchaseCost, lang)}
                    </td>
                    <td className="py-2.5 px-3 text-end font-medium tabular-nums">
                      {diffSel < 0 ? (
                        <span className="text-[#059669]">
                          {formatSignedEuro(diffSel, lang)} {t.savesText}
                        </span>
                      ) : diffSel > 0 ? (
                        <span className="text-[#D97706]">
                          {formatSignedEuro(diffSel, lang)} {t.higherText}
                        </span>
                      ) : (
                        <span className="text-slate-400">{t.equalText}</span>
                      )}
                    </td>
                    <td className="py-2.5 ps-3 text-end font-semibold tabular-nums">
                      {diffCmp < 0 ? (
                        <span className="text-[#059669]">
                          {formatSignedEuro(diffCmp, lang)} {t.savesText}
                        </span>
                      ) : diffCmp > 0 ? (
                        <span className="text-[#D97706]">
                          {formatSignedEuro(diffCmp, lang)} {t.higherText}
                        </span>
                      ) : (
                        <span className="text-slate-400">{t.equalText}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
