export type BundeslandCode =
  | 'BW'
  | 'BY'
  | 'BE'
  | 'BB'
  | 'HB'
  | 'HH'
  | 'HE'
  | 'MV'
  | 'NI'
  | 'NW'
  | 'RP'
  | 'SL'
  | 'SN'
  | 'ST'
  | 'SH'
  | 'TH';

export interface BundeslandInfo {
  code: BundeslandCode;
  nameDe: string;
  nameEn: string;
  capital: string;
  taxRatePct: number;
  typicalHebesatzPct: number;
  tier: 'low' | 'mid' | 'high';
}

export const BUNDESLAENDER: readonly BundeslandInfo[] = [
  {
    code: 'BY',
    nameDe: 'Bayern',
    nameEn: 'Bavaria',
    capital: 'München',
    taxRatePct: 3.5,
    typicalHebesatzPct: 490,
    tier: 'low',
  },
  {
    code: 'BW',
    nameDe: 'Baden-Württemberg',
    nameEn: 'Baden-Württemberg',
    capital: 'Stuttgart',
    taxRatePct: 5.0,
    typicalHebesatzPct: 420,
    tier: 'low',
  },
  {
    code: 'NI',
    nameDe: 'Niedersachsen',
    nameEn: 'Lower Saxony',
    capital: 'Hannover',
    taxRatePct: 5.0,
    typicalHebesatzPct: 510,
    tier: 'low',
  },
  {
    code: 'RP',
    nameDe: 'Rheinland-Pfalz',
    nameEn: 'Rhineland-Palatinate',
    capital: 'Mainz',
    taxRatePct: 5.0,
    typicalHebesatzPct: 480,
    tier: 'low',
  },
  {
    code: 'ST',
    nameDe: 'Sachsen-Anhalt',
    nameEn: 'Saxony-Anhalt',
    capital: 'Magdeburg',
    taxRatePct: 5.0,
    typicalHebesatzPct: 460,
    tier: 'low',
  },
  {
    code: 'TH',
    nameDe: 'Thüringen',
    nameEn: 'Thuringia',
    capital: 'Erfurt',
    taxRatePct: 5.0,
    typicalHebesatzPct: 470,
    tier: 'low',
  },
  {
    code: 'HB',
    nameDe: 'Bremen',
    nameEn: 'Bremen',
    capital: 'Bremen',
    taxRatePct: 5.5,
    typicalHebesatzPct: 580,
    tier: 'mid',
  },
  {
    code: 'HH',
    nameDe: 'Hamburg',
    nameEn: 'Hamburg',
    capital: 'Hamburg',
    taxRatePct: 5.5,
    typicalHebesatzPct: 540,
    tier: 'mid',
  },
  {
    code: 'SN',
    nameDe: 'Sachsen',
    nameEn: 'Saxony',
    capital: 'Dresden',
    taxRatePct: 5.5,
    typicalHebesatzPct: 520,
    tier: 'mid',
  },
  {
    code: 'BE',
    nameDe: 'Berlin',
    nameEn: 'Berlin',
    capital: 'Berlin',
    taxRatePct: 6.0,
    typicalHebesatzPct: 470,
    tier: 'mid',
  },
  {
    code: 'HE',
    nameDe: 'Hessen',
    nameEn: 'Hesse',
    capital: 'Wiesbaden',
    taxRatePct: 6.0,
    typicalHebesatzPct: 530,
    tier: 'mid',
  },
  {
    code: 'MV',
    nameDe: 'Mecklenburg-Vorpommern',
    nameEn: 'Mecklenburg-Western Pomerania',
    capital: 'Schwerin',
    taxRatePct: 6.0,
    typicalHebesatzPct: 450,
    tier: 'mid',
  },
  {
    code: 'BB',
    nameDe: 'Brandenburg',
    nameEn: 'Brandenburg',
    capital: 'Potsdam',
    taxRatePct: 6.5,
    typicalHebesatzPct: 440,
    tier: 'high',
  },
  {
    code: 'NW',
    nameDe: 'Nordrhein-Westfalen',
    nameEn: 'North Rhine-Westphalia',
    capital: 'Düsseldorf',
    taxRatePct: 6.5,
    typicalHebesatzPct: 620,
    tier: 'high',
  },
  {
    code: 'SL',
    nameDe: 'Saarland',
    nameEn: 'Saarland',
    capital: 'Saarbrücken',
    taxRatePct: 6.5,
    typicalHebesatzPct: 490,
    tier: 'high',
  },
  {
    code: 'SH',
    nameDe: 'Schleswig-Holstein',
    nameEn: 'Schleswig-Holstein',
    capital: 'Kiel',
    taxRatePct: 6.5,
    typicalHebesatzPct: 460,
    tier: 'high',
  },
] as const;

export const BUNDESLAND_MAP: Record<BundeslandCode, BundeslandInfo> = BUNDESLAENDER.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<BundeslandCode, BundeslandInfo>
);

export function isValidBundeslandCode(value: unknown): value is BundeslandCode {
  return typeof value === 'string' && value in BUNDESLAND_MAP;
}
