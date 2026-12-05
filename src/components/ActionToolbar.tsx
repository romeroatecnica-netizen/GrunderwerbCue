import { useRef, useState } from 'react';
import {
  Check,
  Download,
  FileJson,
  Link2,
  MessageCircle,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { CANONICAL_ORIGIN } from '../i18n/seoManager';
import { SupportedLang, TranslationBundle } from '../i18n/translations';
import { formatEuro, formatPct } from '../utils/formatters';
import {
  AcquisitionBreakdown,
  CalculatorState,
  DEFAULT_CALCULATOR_STATE,
  encodeShareState,
  generateCsvExport,
  sanitizeCalculatorState,
} from '../utils/grunderwerbEngine';

interface ActionToolbarProps {
  state: CalculatorState;
  active: AcquisitionBreakdown;
  onReplaceState: (next: CalculatorState) => void;
  lang: SupportedLang;
  t: TranslationBundle;
}

export function ActionToolbar({
  state,
  active,
  onReplaceState,
  lang,
  t,
}: ActionToolbarProps) {
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const shareToken = encodeShareState(state);
  const shareUrl = `${CANONICAL_ORIGIN}/${lang === 'en' ? '' : `?lang=${lang}`}#k=${shareToken}`;

  const whatsappText = encodeURIComponent(
    `GrunderwerbCue (${active.nameDe} ${formatPct(active.taxRatePct, lang, 1)}): Kaufpreis ${formatEuro(
      active.purchasePrice,
      lang
    )}, Kaufnebenkosten ${formatEuro(active.totalKaufnebenkosten, lang)} (${formatPct(
      active.kaufnebenkostenPct,
      lang
    )}), Total ${formatEuro(active.totalPurchaseCost, lang)} — ${shareUrl}`
  );

  const handleCopyLink = async () => {
    try {
      const localUrl = `${window.location.origin}${window.location.pathname}${
        lang === 'en' ? '' : `?lang=${lang}`
      }#k=${shareToken}`;
      await navigator.clipboard.writeText(localUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.hash = `k=${shareToken}`;
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const csv = generateCsvExport(state);
    triggerDownload(csv, `grunderwerbcue-${state.bundeslandCode.toLowerCase()}.csv`, 'text/csv;charset=utf-8;');
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        app: 'GrunderwerbCue',
        version: 1,
        exportedAt: new Date().toISOString(),
        state,
      },
      null,
      2
    );
    triggerDownload(payload, `grunderwerbcue-${state.bundeslandCode.toLowerCase()}.json`, 'application/json');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;
      const rawState = parsed && typeof parsed === 'object' && 'state' in parsed ? parsed.state : parsed;
      if (!rawState || typeof rawState !== 'object' || !('purchasePrice' in rawState)) {
        setStatusMsg({ type: 'err', text: t.importError });
        return;
      }
      onReplaceState(sanitizeCalculatorState(rawState));
      setStatusMsg({ type: 'ok', text: t.importSuccess });
      window.setTimeout(() => setStatusMsg(null), 3500);
    } catch {
      setStatusMsg({ type: 'err', text: t.importError });
    }
  };

  return (
    <div className="no-print rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                : 'border-[#1E40AF] bg-[#1E40AF] text-white hover:bg-blue-800'
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Link2 className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? t.actionsCopied : t.actionsCopyLink}
          </button>

          <a
            href={`https://wa.me/?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-[#D97706] hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsWhatsapp}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsExportCsv}
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsExportJson}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsImportJson}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsPrint}
          </button>

          <button
            type="button"
            onClick={() => {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
              onReplaceState({ ...DEFAULT_CALCULATOR_STATE });
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t.actionsReset}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          className={`mt-2.5 text-xs font-medium ${
            statusMsg.type === 'ok' ? 'text-[#059669]' : 'text-[#D97706]'
          }`}
        >
          {statusMsg.text}
        </div>
      )}
    </div>
  );
}
