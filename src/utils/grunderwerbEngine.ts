import { BUNDESLAENDER, BUNDESLAND_MAP, BundeslandCode, isValidBundeslandCode } from '../data/bundeslaender';

export type NotarInputMode = 'percent' | 'amount';
export type GrundsteuerInputMode = 'direct' | 'hebesatz';

export interface CalculatorState {
  purchasePrice: number;
  bundeslandCode: BundeslandCode;
  compareBundeslandCode: BundeslandCode;
  customRates: Partial<Record<BundeslandCode, number>>;
  notarMode: NotarInputMode;
  notarGrundbuchPct: number;
  notarGrundbuchAmount: number;
  maklerPct: number;
  grundsteuerMode: GrundsteuerInputMode;
  estimatedAnnualGrundsteuer: number;
  grundsteuerPropertyValue: number;
  steuermesszahlPct: number;
  hebesatzPct: number;
  eigenkapital: number;
  notes: string;
}

export interface AcquisitionBreakdown {
  bundeslandCode: BundeslandCode;
  nameDe: string;
  nameEn: string;
  capital: string;
  taxRatePct: number;
  officialRatePct: number;
  isCustomRate: boolean;
  purchasePrice: number;
  grunderwerbsteuer: number;
  notarGrundbuch: number;
  notarEffectivePct: number;
  maklerprovision: number;
  maklerEffectivePct: number;
  totalKaufnebenkosten: number;
  kaufnebenkostenPct: number;
  totalPurchaseCost: number;
  annualGrundsteuer: number;
  monthlyGrundsteuer: number;
  eigenkapital: number;
  financingNeeded: number;
  cashCoveredKaufnebenkosten: boolean;
  remainingEquityAfterFees: number;
  cashShortfallForFees: number;
}

export interface BundeslandComparisonRow {
  code: BundeslandCode;
  nameDe: string;
  nameEn: string;
  capital: string;
  taxRatePct: number;
  officialRatePct: number;
  isCustomRate: boolean;
  grunderwerbsteuer: number;
  notarGrundbuch: number;
  maklerprovision: number;
  totalKaufnebenkosten: number;
  kaufnebenkostenPct: number;
  totalPurchaseCost: number;
  annualGrundsteuer: number;
  diffVsSelected: number;
  diffVsCompare: number;
  isSelected: boolean;
  isCompareTarget: boolean;
}

export interface PresetScenario {
  id: string;
  labelKey: 'presetBavaria' | 'presetNrw' | 'presetBerlin' | 'presetDirect';
  state: Partial<CalculatorState>;
}

export const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  purchasePrice: 450000,
  bundeslandCode: 'BY',
  compareBundeslandCode: 'NW',
  customRates: {},
  notarMode: 'percent',
  notarGrundbuchPct: 2.0,
  notarGrundbuchAmount: 9000,
  maklerPct: 3.57,
  grundsteuerMode: 'direct',
  estimatedAnnualGrundsteuer: 480,
  grundsteuerPropertyValue: 280000,
  steuermesszahlPct: 0.031,
  hebesatzPct: 490,
  eigenkapital: 100000,
  notes: '',
};

export const PRESET_SCENARIOS: readonly PresetScenario[] = [
  {
    id: 'bavaria-low',
    labelKey: 'presetBavaria',
    state: {
      purchasePrice: 450000,
      bundeslandCode: 'BY',
      compareBundeslandCode: 'NW',
      customRates: {},
      notarMode: 'percent',
      notarGrundbuchPct: 2.0,
      notarGrundbuchAmount: 9000,
      maklerPct: 3.57,
      grundsteuerMode: 'direct',
      estimatedAnnualGrundsteuer: 460,
      eigenkapital: 100000,
    },
  },
  {
    id: 'nrw-high',
    labelKey: 'presetNrw',
    state: {
      purchasePrice: 450000,
      bundeslandCode: 'NW',
      compareBundeslandCode: 'BY',
      customRates: {},
      notarMode: 'percent',
      notarGrundbuchPct: 2.0,
      notarGrundbuchAmount: 9000,
      maklerPct: 3.57,
      grundsteuerMode: 'direct',
      estimatedAnnualGrundsteuer: 640,
      eigenkapital: 100000,
    },
  },
  {
    id: 'berlin-apt',
    labelKey: 'presetBerlin',
    state: {
      purchasePrice: 520000,
      bundeslandCode: 'BE',
      compareBundeslandCode: 'BY',
      customRates: {},
      notarMode: 'percent',
      notarGrundbuchPct: 2.0,
      notarGrundbuchAmount: 10400,
      maklerPct: 3.57,
      grundsteuerMode: 'direct',
      estimatedAnnualGrundsteuer: 540,
      eigenkapital: 120000,
    },
  },
  {
    id: 'direct-no-makler',
    labelKey: 'presetDirect',
    state: {
      purchasePrice: 380000,
      bundeslandCode: 'BW',
      compareBundeslandCode: 'NW',
      customRates: {},
      notarMode: 'percent',
      notarGrundbuchPct: 2.0,
      notarGrundbuchAmount: 7600,
      maklerPct: 0,
      grundsteuerMode: 'direct',
      estimatedAnnualGrundsteuer: 410,
      eigenkapital: 80000,
    },
  },
];

export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export function roundEuro(val: number): number {
  return Math.round(val);
}

export function getEffectiveTaxRatePct(state: CalculatorState, code: BundeslandCode): number {
  const official = BUNDESLAND_MAP[code].taxRatePct;
  const custom = state.customRates?.[code];
  if (typeof custom === 'number' && Number.isFinite(custom) && custom >= 0 && custom <= 15) {
    return Math.round(custom * 100) / 100;
  }
  return official;
}

export function computeAnnualGrundsteuer(state: CalculatorState): number {
  if (state.grundsteuerMode === 'hebesatz') {
    const baseVal = clampNumber(state.grundsteuerPropertyValue, 0, 50000000, 0);
    const messzahl = clampNumber(state.steuermesszahlPct, 0, 1, 0.031);
    const hebesatz = clampNumber(state.hebesatzPct, 0, 2000, 490);
    return roundEuro(baseVal * (messzahl / 100) * (hebesatz / 100));
  }
  return roundEuro(clampNumber(state.estimatedAnnualGrundsteuer, 0, 100000, 0));
}

export function computeNotarGrundbuch(state: CalculatorState, purchasePrice: number): { amount: number; effectivePct: number } {
  if (state.notarMode === 'amount') {
    const amount = roundEuro(clampNumber(state.notarGrundbuchAmount, 0, 2000000, 0));
    const effectivePct = purchasePrice > 0 ? Math.round((amount / purchasePrice) * 10000) / 100 : 0;
    return { amount, effectivePct };
  }
  const pct = clampNumber(state.notarGrundbuchPct, 0, 10, 2.0);
  const amount = roundEuro(purchasePrice * (pct / 100));
  return { amount, effectivePct: Math.round(pct * 100) / 100 };
}

export function calculateAcquisitionCosts(
  state: CalculatorState,
  overrideCode?: BundeslandCode
): AcquisitionBreakdown {
  const code = overrideCode ?? state.bundeslandCode;
  const info = BUNDESLAND_MAP[code];
  const purchasePrice = roundEuro(clampNumber(state.purchasePrice, 0, 100000000, 0));
  const taxRatePct = getEffectiveTaxRatePct(state, code);
  const isCustomRate = Math.abs(taxRatePct - info.taxRatePct) > 0.001;

  const grunderwerbsteuer = roundEuro(purchasePrice * (taxRatePct / 100));
  const { amount: notarGrundbuch, effectivePct: notarEffectivePct } = computeNotarGrundbuch(state, purchasePrice);

  const maklerEffectivePct = Math.round(clampNumber(state.maklerPct, 0, 15, 0) * 100) / 100;
  const maklerprovision = roundEuro(purchasePrice * (maklerEffectivePct / 100));

  const totalKaufnebenkosten = grunderwerbsteuer + notarGrundbuch + maklerprovision;
  const kaufnebenkostenPct =
    purchasePrice > 0 ? Math.round((totalKaufnebenkosten / purchasePrice) * 10000) / 100 : 0;
  const totalPurchaseCost = purchasePrice + totalKaufnebenkosten;

  const annualGrundsteuer = computeAnnualGrundsteuer(state);
  const monthlyGrundsteuer = Math.round((annualGrundsteuer / 12) * 100) / 100;

  const eigenkapital = roundEuro(clampNumber(state.eigenkapital, 0, 100000000, 0));
  const financingNeeded = Math.max(0, totalPurchaseCost - eigenkapital);
  const cashCoveredKaufnebenkosten = eigenkapital >= totalKaufnebenkosten;
  const remainingEquityAfterFees = Math.max(0, eigenkapital - totalKaufnebenkosten);
  const cashShortfallForFees = Math.max(0, totalKaufnebenkosten - eigenkapital);

  return {
    bundeslandCode: code,
    nameDe: info.nameDe,
    nameEn: info.nameEn,
    capital: info.capital,
    taxRatePct,
    officialRatePct: info.taxRatePct,
    isCustomRate,
    purchasePrice,
    grunderwerbsteuer,
    notarGrundbuch,
    notarEffectivePct,
    maklerprovision,
    maklerEffectivePct,
    totalKaufnebenkosten,
    kaufnebenkostenPct,
    totalPurchaseCost,
    annualGrundsteuer,
    monthlyGrundsteuer,
    eigenkapital,
    financingNeeded,
    cashCoveredKaufnebenkosten,
    remainingEquityAfterFees,
    cashShortfallForFees,
  };
}

export function compareAllBundeslaender(state: CalculatorState): BundeslandComparisonRow[] {
  const selectedBreakdown = calculateAcquisitionCosts(state, state.bundeslandCode);
  const compareBreakdown = calculateAcquisitionCosts(state, state.compareBundeslandCode);

  return BUNDESLAENDER.map((bl) => {
    const b = calculateAcquisitionCosts(state, bl.code);
    return {
      code: bl.code,
      nameDe: bl.nameDe,
      nameEn: bl.nameEn,
      capital: bl.capital,
      taxRatePct: b.taxRatePct,
      officialRatePct: b.officialRatePct,
      isCustomRate: b.isCustomRate,
      grunderwerbsteuer: b.grunderwerbsteuer,
      notarGrundbuch: b.notarGrundbuch,
      maklerprovision: b.maklerprovision,
      totalKaufnebenkosten: b.totalKaufnebenkosten,
      kaufnebenkostenPct: b.kaufnebenkostenPct,
      totalPurchaseCost: b.totalPurchaseCost,
      annualGrundsteuer: b.annualGrundsteuer,
      diffVsSelected: b.totalPurchaseCost - selectedBreakdown.totalPurchaseCost,
      diffVsCompare: b.totalPurchaseCost - compareBreakdown.totalPurchaseCost,
      isSelected: bl.code === state.bundeslandCode,
      isCompareTarget: bl.code === state.compareBundeslandCode,
    };
  });
}

export function sanitizeCalculatorState(raw: unknown): CalculatorState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_CALCULATOR_STATE };
  }
  const obj = raw as Record<string, unknown>;
  const bundeslandCode = isValidBundeslandCode(obj.bundeslandCode)
    ? obj.bundeslandCode
    : DEFAULT_CALCULATOR_STATE.bundeslandCode;
  const compareBundeslandCode = isValidBundeslandCode(obj.compareBundeslandCode)
    ? obj.compareBundeslandCode
    : DEFAULT_CALCULATOR_STATE.compareBundeslandCode;

  const customRates: Partial<Record<BundeslandCode, number>> = {};
  if (obj.customRates && typeof obj.customRates === 'object') {
    for (const [k, v] of Object.entries(obj.customRates as Record<string, unknown>)) {
      if (isValidBundeslandCode(k) && typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 15) {
        customRates[k] = Math.round(v * 100) / 100;
      }
    }
  }

  const notarMode: NotarInputMode = obj.notarMode === 'amount' ? 'amount' : 'percent';
  const grundsteuerMode: GrundsteuerInputMode = obj.grundsteuerMode === 'hebesatz' ? 'hebesatz' : 'direct';

  const notes =
    typeof obj.notes === 'string'
      ? obj.notes.slice(0, 500)
      : DEFAULT_CALCULATOR_STATE.notes;

  return {
    purchasePrice: roundEuro(clampNumber(obj.purchasePrice, 10000, 100000000, DEFAULT_CALCULATOR_STATE.purchasePrice)),
    bundeslandCode,
    compareBundeslandCode,
    customRates,
    notarMode,
    notarGrundbuchPct: Math.round(clampNumber(obj.notarGrundbuchPct, 0, 10, DEFAULT_CALCULATOR_STATE.notarGrundbuchPct) * 100) / 100,
    notarGrundbuchAmount: roundEuro(clampNumber(obj.notarGrundbuchAmount, 0, 2000000, DEFAULT_CALCULATOR_STATE.notarGrundbuchAmount)),
    maklerPct: Math.round(clampNumber(obj.maklerPct, 0, 15, DEFAULT_CALCULATOR_STATE.maklerPct) * 100) / 100,
    grundsteuerMode,
    estimatedAnnualGrundsteuer: roundEuro(clampNumber(obj.estimatedAnnualGrundsteuer, 0, 100000, DEFAULT_CALCULATOR_STATE.estimatedAnnualGrundsteuer)),
    grundsteuerPropertyValue: roundEuro(clampNumber(obj.grundsteuerPropertyValue, 0, 50000000, DEFAULT_CALCULATOR_STATE.grundsteuerPropertyValue)),
    steuermesszahlPct: Math.round(clampNumber(obj.steuermesszahlPct, 0, 1, DEFAULT_CALCULATOR_STATE.steuermesszahlPct) * 10000) / 10000,
    hebesatzPct: roundEuro(clampNumber(obj.hebesatzPct, 0, 2000, DEFAULT_CALCULATOR_STATE.hebesatzPct)),
    eigenkapital: roundEuro(clampNumber(obj.eigenkapital, 0, 100000000, DEFAULT_CALCULATOR_STATE.eigenkapital)),
    notes,
  };
}

export function encodeShareState(state: CalculatorState): string {
  const compact = {
    p: state.purchasePrice,
    b: state.bundeslandCode,
    c: state.compareBundeslandCode,
    r: state.customRates,
    nm: state.notarMode,
    np: state.notarGrundbuchPct,
    na: state.notarGrundbuchAmount,
    mp: state.maklerPct,
    gm: state.grundsteuerMode,
    ga: state.estimatedAnnualGrundsteuer,
    gv: state.grundsteuerPropertyValue,
    sm: state.steuermesszahlPct,
    hb: state.hebesatzPct,
    ek: state.eigenkapital,
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeShareState(hashToken: string): CalculatorState | null {
  try {
    const clean = hashToken.replace(/^#?k=/, '').trim();
    if (!clean || clean.length > 4096) return null;
    const base64 = clean.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
    const binary = atob(base64 + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Record<string, unknown>;
    return sanitizeCalculatorState({
      purchasePrice: parsed.p,
      bundeslandCode: parsed.b,
      compareBundeslandCode: parsed.c,
      customRates: parsed.r,
      notarMode: parsed.nm,
      notarGrundbuchPct: parsed.np,
      notarGrundbuchAmount: parsed.na,
      maklerPct: parsed.mp,
      grundsteuerMode: parsed.gm,
      estimatedAnnualGrundsteuer: parsed.ga,
      grundsteuerPropertyValue: parsed.gv,
      steuermesszahlPct: parsed.sm,
      hebesatzPct: parsed.hb,
      eigenkapital: parsed.ek,
      notes: '',
    });
  } catch {
    return null;
  }
}

export function generateCsvExport(state: CalculatorState): string {
  const active = calculateAcquisitionCosts(state, state.bundeslandCode);
  const rows = compareAllBundeslaender(state);

  const escapeCsv = (val: string | number): string => {
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines: string[] = [
    'GrunderwerbCue Export — German Grunderwerbsteuer & Kaufnebenkosten',
    `Selected Bundesland,${escapeCsv(active.nameDe)} (${active.bundeslandCode})`,
    `Purchase Price (Kaufpreis EUR),${active.purchasePrice}`,
    `Grunderwerbsteuer Rate (%),${active.taxRatePct.toFixed(2)}`,
    `Grunderwerbsteuer (EUR),${active.grunderwerbsteuer}`,
    `Notar & Grundbuch (${active.notarEffectivePct.toFixed(2)}% EUR),${active.notarGrundbuch}`,
    `Maklerprovision (${active.maklerEffectivePct.toFixed(2)}% EUR),${active.maklerprovision}`,
    `Total Kaufnebenkosten (EUR),${active.totalKaufnebenkosten}`,
    `Total Kaufnebenkosten (%),${active.kaufnebenkostenPct.toFixed(2)}`,
    `Total Purchase Cost (EUR),${active.totalPurchaseCost}`,
    `Estimated Annual Grundsteuer (EUR/yr),${active.annualGrundsteuer}`,
    `Optional Eigenkapital (EUR),${active.eigenkapital}`,
    `Remaining Financing Needed (EUR),${active.financingNeeded}`,
    '',
    '16 Bundeslaender Comparison',
    [
      'Code',
      'Bundesland (DE)',
      'Bundesland (EN)',
      'Grunderwerbsteuer (%)',
      'Grunderwerbsteuer (EUR)',
      'Notar & Grundbuch (EUR)',
      'Maklerprovision (EUR)',
      'Total Kaufnebenkosten (EUR)',
      'Kaufnebenkosten (%)',
      'Total Purchase Cost (EUR)',
      'Est. Annual Grundsteuer (EUR)',
      `Diff vs ${state.bundeslandCode} (EUR)`,
      `Diff vs ${state.compareBundeslandCode} (EUR)`,
    ].join(','),
  ];

  for (const r of rows) {
    lines.push(
      [
        r.code,
        escapeCsv(r.nameDe),
        escapeCsv(r.nameEn),
        r.taxRatePct.toFixed(2),
        r.grunderwerbsteuer,
        r.notarGrundbuch,
        r.maklerprovision,
        r.totalKaufnebenkosten,
        r.kaufnebenkostenPct.toFixed(2),
        r.totalPurchaseCost,
        r.annualGrundsteuer,
        r.diffVsSelected,
        r.diffVsCompare,
      ].join(',')
    );
  }

  return '\uFEFF' + lines.join('\r\n');
}
