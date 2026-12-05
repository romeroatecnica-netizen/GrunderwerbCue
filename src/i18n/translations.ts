export type SupportedLang = 'en' | 'de' | 'es' | 'fr' | 'pt' | 'ar' | 'hi' | 'ru' | 'zh' | 'ja';

export const SUPPORTED_LANGS: readonly SupportedLang[] = [
  'en',
  'de',
  'es',
  'fr',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export const LANG_LABELS: Record<SupportedLang, { native: string; short: string; dir: 'ltr' | 'rtl' }> = {
  en: { native: 'English', short: 'EN', dir: 'ltr' },
  de: { native: 'Deutsch', short: 'DE', dir: 'ltr' },
  es: { native: 'Español', short: 'ES', dir: 'ltr' },
  fr: { native: 'Français', short: 'FR', dir: 'ltr' },
  pt: { native: 'Português', short: 'PT', dir: 'ltr' },
  ar: { native: 'العربية', short: 'AR', dir: 'rtl' },
  hi: { native: 'हिन्दी', short: 'HI', dir: 'ltr' },
  ru: { native: 'Русский', short: 'RU', dir: 'ltr' },
  zh: { native: '中文', short: 'ZH', dir: 'ltr' },
  ja: { native: '日本語', short: 'JA', dir: 'ltr' },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationBundle {
  seoTitle: string;
  seoDescription: string;
  navCalculator: string;
  navStates: string;
  navVisuals: string;
  navGuide: string;
  navFaq: string;
  languageLabel: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  presetsLabel: string;
  presetBavaria: string;
  presetNrw: string;
  presetBerlin: string;
  presetDirect: string;
  purchasePriceLabel: string;
  bundeslandLabel: string;
  compareBundeslandLabel: string;
  taxRateLabel: string;
  officialRateNote: string;
  editTaxRate: string;
  resetRate: string;
  notarLabel: string;
  notarModePct: string;
  notarModeEur: string;
  maklerLabel: string;
  maklerDirectSale: string;
  maklerStandardSplit: string;
  grundsteuerLabel: string;
  grundsteuerModeDirect: string;
  grundsteuerModeHebesatz: string;
  grundsteuerPerYear: string;
  grundsteuerPerMonth: string;
  grundsteuerValueLabel: string;
  steuermesszahlLabel: string;
  hebesatzLabel: string;
  eigenkapitalLabel: string;
  eigenkapitalHint: string;
  notesLabel: string;
  notesPlaceholder: string;
  kpiTotalCost: string;
  kpiKaufnebenkosten: string;
  kpiGrunderwerbsteuer: string;
  kpiStateDelta: string;
  kpiSavingsLabel: string;
  kpiSurchargeLabel: string;
  kpiSameRateLabel: string;
  breakdownTitle: string;
  itemKaufpreis: string;
  itemGrunderwerbsteuer: string;
  itemNotarGrundbuch: string;
  itemMaklerprovision: string;
  itemTotalNebenkosten: string;
  itemTotalAcquisition: string;
  itemAnnualGrundsteuer: string;
  equitySummaryTitle: string;
  equityCoversFees: string;
  equityShortfall: string;
  financingNeededLabel: string;
  remainingForPriceLabel: string;
  visualsTitle: string;
  chartBreakdownTitle: string;
  chartStatesTitle: string;
  chartStatesHint: string;
  schematicTitle: string;
  schematicSubtitle: string;
  schematicUpfront: string;
  schematicRecurring: string;
  tableTitle: string;
  tableSubtitle: string;
  tableSearchPlaceholder: string;
  filterAll: string;
  filterLow: string;
  filterMid: string;
  filterHigh: string;
  colState: string;
  colRate: string;
  colTransferTax: string;
  colNotarMakler: string;
  colTotalFees: string;
  colTotalCost: string;
  colGrundsteuerYr: string;
  colDiffVsSelected: string;
  colDiffVsCompare: string;
  selectedMarker: string;
  compareMarker: string;
  savesText: string;
  higherText: string;
  equalText: string;
  emptyFilterTitle: string;
  emptyFilterReset: string;
  actionsCopyLink: string;
  actionsCopied: string;
  actionsWhatsapp: string;
  actionsExportCsv: string;
  actionsExportJson: string;
  actionsImportJson: string;
  actionsPrint: string;
  actionsReset: string;
  importError: string;
  importSuccess: string;
  printSummaryHeader: string;
  editorialH2Rates: string;
  editorialH3LowVsHigh: string;
  editorialP1: string;
  editorialP2: string;
  editorialH2Fees: string;
  editorialH3NotarMakler: string;
  editorialP3: string;
  editorialH3Grundsteuer: string;
  editorialP4: string;
  editorialH2Compare: string;
  editorialP5: string;
  faqTitle: string;
  faqs: readonly FaqItem[];
  disclaimerText: string;
  footerCopyright: string;
}

const EN_BUNDLE: TranslationBundle = {
  seoTitle: 'GrunderwerbCue — German Grunderwerbsteuer & Kaufnebenkosten Calculator',
  seoDescription:
    'Calculate German Grunderwerbsteuer across all 16 Bundesländer (3.5%–6.5%), Notar & Grundbuch, Maklerprovision, annual Grundsteuer, and state-by-state savings.',
  navCalculator: 'Calculator',
  navStates: '16 States',
  navVisuals: 'Charts',
  navGuide: 'Tax Guide',
  navFaq: 'FAQ',
  languageLabel: 'Language',
  heroEyebrow: '100% Client-Side · 16 German Bundesländer · DE / EN Bilingual Focus',
  heroTitle: 'German Grunderwerbsteuer & Kaufnebenkosten Calculator',
  heroSubtitle:
    'Model property transfer tax across all 16 federal states (3.5% to 6.5%), Notar & Grundbuch fees, Maklerprovision, annual Grundsteuer, and state-to-state savings in real time.',
  presetsLabel: 'Quick Scenarios',
  presetBavaria: 'Bavaria Low Tax €450,000 (3.5%)',
  presetNrw: 'NRW High Tax €450,000 (6.5%)',
  presetBerlin: 'Berlin Apartment €520,000 (6.0%)',
  presetDirect: 'Direct Sale No Makler €380,000 (0%)',
  purchasePriceLabel: 'Purchase Price (Kaufpreis)',
  bundeslandLabel: 'Federal State (Bundesland)',
  compareBundeslandLabel: 'Compare Against (Vergleich)',
  taxRateLabel: 'Grunderwerbsteuer Rate',
  officialRateNote: 'Official state rate',
  editTaxRate: 'Override rate',
  resetRate: 'Reset to official',
  notarLabel: 'Notar & Grundbuch (Notary & Land Registry)',
  notarModePct: '% of Price',
  notarModeEur: 'Fixed €',
  maklerLabel: 'Broker Commission (Maklerprovision)',
  maklerDirectSale: '0% Direct',
  maklerStandardSplit: '3.57% Split',
  grundsteuerLabel: 'Estimated Annual Grundsteuer (Property Tax)',
  grundsteuerModeDirect: 'Direct €/yr',
  grundsteuerModeHebesatz: 'Estimate via Hebesatz',
  grundsteuerPerYear: '/ year',
  grundsteuerPerMonth: '/ month',
  grundsteuerValueLabel: 'Assessed Value (Grundsteuerwert €)',
  steuermesszahlLabel: 'Steuermesszahl (%)',
  hebesatzLabel: 'Municipal Hebesatz (%)',
  eigenkapitalLabel: 'Own Equity / Down Payment (Eigenkapital, optional)',
  eigenkapitalHint: 'German lenders typically require buyers to cover Kaufnebenkosten from Eigenkapital.',
  notesLabel: 'Scenario Notes (Local Browser Only)',
  notesPlaceholder: 'Optional planning notes (never enter real names, exact addresses, IBANs, or tax IDs)...',
  kpiTotalCost: 'Total Purchase Cost (Gesamtkosten)',
  kpiKaufnebenkosten: 'Total Closing Costs (Kaufnebenkosten)',
  kpiGrunderwerbsteuer: 'Grunderwerbsteuer',
  kpiStateDelta: 'Difference vs Comparison State',
  kpiSavingsLabel: 'Saves',
  kpiSurchargeLabel: 'Higher cost',
  kpiSameRateLabel: 'Identical tax rate',
  breakdownTitle: 'Itemized Acquisition Breakdown',
  itemKaufpreis: 'Property Purchase Price (Kaufpreis)',
  itemGrunderwerbsteuer: 'Real Estate Transfer Tax (Grunderwerbsteuer)',
  itemNotarGrundbuch: 'Notary & Land Registry (Notar & Grundbuch)',
  itemMaklerprovision: 'Real Estate Broker (Maklerprovision)',
  itemTotalNebenkosten: 'Total Closing Costs (Kaufnebenkosten)',
  itemTotalAcquisition: 'Total Acquisition Budget',
  itemAnnualGrundsteuer: 'Recurring Annual Property Tax (Grundsteuer)',
  equitySummaryTitle: 'Eigenkapital & Financing Coverage',
  equityCoversFees: 'Eigenkapital covers all Kaufnebenkosten',
  equityShortfall: 'Shortfall to cover Kaufnebenkosten in cash',
  financingNeededLabel: 'Estimated Mortgage Needed',
  remainingForPriceLabel: 'Equity left toward Kaufpreis',
  visualsTitle: 'Cost Structure & 16-State Comparison Charts',
  chartBreakdownTitle: 'Acquisition Cost Composition',
  chartStatesTitle: 'Total Purchase Cost Across All 16 Bundesländer',
  chartStatesHint: 'Click any bar to switch the active Bundesland',
  schematicTitle: 'How German Property Acquisition Costs Stack Up',
  schematicSubtitle: 'One-time closing costs (Kaufnebenkosten) vs ongoing holding tax (Grundsteuer)',
  schematicUpfront: 'One-Time Upfront Costs',
  schematicRecurring: 'Recurring Holding Cost',
  tableTitle: '16 Bundesländer Grunderwerbsteuer & Total Cost Comparison',
  tableSubtitle: 'Click any state row to set it as your active calculation state.',
  tableSearchPlaceholder: 'Search state or capital...',
  filterAll: 'All 16 States',
  filterLow: '3.5% – 5.0%',
  filterMid: '5.5% – 6.0%',
  filterHigh: '6.5%',
  colState: 'Bundesland',
  colRate: 'Tax Rate',
  colTransferTax: 'Grunderwerbsteuer',
  colNotarMakler: 'Notar + Makler',
  colTotalFees: 'Kaufnebenkosten',
  colTotalCost: 'Total Cost',
  colGrundsteuerYr: 'Grundsteuer / yr',
  colDiffVsSelected: 'vs Active',
  colDiffVsCompare: 'vs Compare',
  selectedMarker: 'Active',
  compareMarker: 'Compare',
  savesText: 'Saves',
  higherText: 'Higher',
  equalText: 'Equal',
  emptyFilterTitle: 'No federal states match the current filter.',
  emptyFilterReset: 'Show all 16 states',
  actionsCopyLink: 'Copy Share Link',
  actionsCopied: 'Link Copied',
  actionsWhatsapp: 'WhatsApp',
  actionsExportCsv: 'Export CSV',
  actionsExportJson: 'Export JSON',
  actionsImportJson: 'Import JSON',
  actionsPrint: 'Print Report',
  actionsReset: 'Reset',
  importError: 'Invalid JSON scenario file. Please export a valid GrunderwerbCue file first.',
  importSuccess: 'Scenario imported from JSON.',
  printSummaryHeader: 'GrunderwerbCue — German Property Acquisition & Tax Report',
  editorialH2Rates: 'How Grunderwerbsteuer Varies Across All 16 German Bundesländer',
  editorialH3LowVsHigh: 'Why Bavaria (3.5%) Differs So Sharply from 6.5% States',
  editorialP1:
    'In Germany, real estate transfer tax (Grunderwerbsteuer) is levied by each federal state rather than uniformly at the federal level. Since the 2006 federalism reform, every Bundesland sets its own rate applied directly to the notarized purchase price (Kaufpreis). Bavaria remains the lowest at 3.5%, followed by a 5.0% tier (Baden-Württemberg, Lower Saxony, Rhineland-Palatinate, Saxony-Anhalt, and Thuringia), mid-tier rates of 5.5% to 6.0% (Bremen, Hamburg, Saxony, Berlin, Hesse, and Mecklenburg-Western Pomerania), and the 6.5% ceiling in North Rhine-Westphalia, Brandenburg, Saarland, and Schleswig-Holstein.',
  editorialP2:
    'On a €450,000 property purchase, that 3.0 percentage point spread translates directly into €13,500 in extra upfront tax before notary or brokerage fees are even added. Because transfer tax must normally be paid out of liquid cash rather than rolled into a standard mortgage, differences between Bundesländer directly shape the equity (Eigenkapital) required to close.',
  editorialH2Fees: 'Breakdown of Kaufnebenkosten & Annual Grundsteuer',
  editorialH3NotarMakler: 'Notar & Grundbuch (~2.0%) and Maklerprovision (0% to 3.57%)',
  editorialP3:
    'Beyond transfer tax, German buyers pay statutory notary fees and land registry charges (Notar & Grundbuch), typically totaling around 1.5% to 2.0% of the purchase price for drafting the deed, administering escrow notices, and registering ownership and mortgage liens (Grundschuld). If a broker facilitates a residential purchase, the statutory split rule generally caps the buyer share at half of the total commission—commonly 3.57% including 19% VAT—while direct sales from owners or developers carry 0% Maklerprovision.',
  editorialH3Grundsteuer: 'Estimating Recurring Annual Grundsteuer',
  editorialP4:
    'Unlike one-time Grunderwerbsteuer, municipal property tax (Grundsteuer) recurs every year you hold the property. Following Germany’s property tax reform, assessments combine the property tax value (Grundsteuerwert), the statutory tax rate factor (Steuermesszahl), and the local municipality multiplier (Hebesatz). Separating one-time closing costs from annual Grundsteuer prevents mixing capital outlays with ongoing operating cash flow.',
  editorialH2Compare: 'How to Read the Bundesland-Vergleich Table',
  editorialP5:
    'Use the 16-state comparison table to quantify the exact euro delta (Δ €) between your target state and any benchmark state—for instance comparing Berlin (6.0%) or North Rhine-Westphalia (6.5%) against Bavaria (3.5%). Clicking any state row switches the active calculation immediately while keeping your purchase price, notary assumptions, and brokerage rate constant.',
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      question: 'Can Grunderwerbsteuer and Kaufnebenkosten be financed inside a German mortgage?',
      answer:
        'Most German banks expect buyers to pay Kaufnebenkosten (Grunderwerbsteuer, Notar & Grundbuch, and Maklerprovision) from their own cash equity (Eigenkapital). Financing above 100% of the property value (110% Vollfinanzierung) is rarer and typically carries higher mortgage interest rates.',
    },
    {
      question: 'How is Maklerprovision split between buyer and seller in Germany?',
      answer:
        'Since December 2020, German federal law requires that when a broker represents both parties on a residential home or apartment sale, the buyer’s share may not exceed the seller’s share (commonly 3.57% incl. VAT each). For direct private or developer sales without an agent, you can set Maklerprovision to 0%.',
    },
    {
      question: 'What is the difference between Grunderwerbsteuer and Grundsteuer?',
      answer:
        'Grunderwerbsteuer is a one-time transfer tax (3.5%–6.5% depending on the Bundesland) paid once upon purchasing real estate. Grundsteuer is an ongoing annual municipal property tax paid every year of ownership based on property valuation and the local Hebesatz.',
    },
    {
      question: 'Does GrunderwerbCue upload my numbers or personal data to any server?',
      answer:
        'No. Everything runs 100% locally in your browser with zero backend APIs or AI calls. Your inputs are saved only to your browser’s localStorage, and share links encode parameters solely in the URL hash (#k=...).',
    },
  ],
  disclaimerText:
    '100% client-side German Grunderwerbsteuer by Bundesland (all 16 states) & Kaufnebenkosten calculator modeling Grunderwerbsteuer, Notar & Grundbuch, Maklerprovision, estimated annual Grundsteuer, and state-to-state cost comparisons with bilingual DE/EN focus. Educational and property-buying planning utility only — state transfer tax rates, notary/land-registry fees, brokerage commissions, and annual Grundsteuer assessments depend on legislation, contract terms, and municipal/property valuations; verify exact figures with a German Notar, Steuerberater, or financial advisor. Never enter real names, exact property addresses, IBAN/bank details, tax IDs, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footerCopyright: 'GrunderwerbCue · Deterministic Client-Side Property Acquisition Calculator',
};

const DE_BUNDLE: TranslationBundle = {
  seoTitle: 'GrunderwerbCue — Grunderwerbsteuer nach Bundesland & Kaufnebenkosten',
  seoDescription:
    'Grunderwerbsteuer für alle 16 Bundesländer (3,5 %–6,5 %), Notar & Grundbuch, Maklerprovision, jährliche Grundsteuer und Bundesland-Vergleich sofort im Browser berechnen.',
  navCalculator: 'Rechner',
  navStates: '16 Länder',
  navVisuals: 'Diagramme',
  navGuide: 'Ratgeber',
  navFaq: 'FAQ',
  languageLabel: 'Sprache',
  heroEyebrow: '100 % Client-Side · Alle 16 Bundesländer · Zweisprachig DE / EN',
  heroTitle: 'Grunderwerbsteuer & Kaufnebenkosten Rechner (16 Bundesländer)',
  heroSubtitle:
    'Berechnen Sie Grunderwerbsteuer (3,5 % bis 6,5 %), Notar & Grundbuch, Maklerprovision, geschätzte jährliche Grundsteuer und Ersparnisse im Bundesland-Vergleich in Echtzeit.',
  presetsLabel: 'Schnellbeispiele',
  presetBavaria: 'Bayern 3,5 % · 450.000 €',
  presetNrw: 'NRW 6,5 % · 450.000 €',
  presetBerlin: 'Berlin Wohnung 6,0 % · 520.000 €',
  presetDirect: 'Ohne Makler (0 %) · 380.000 €',
  purchasePriceLabel: 'Kaufpreis der Immobilie',
  bundeslandLabel: 'Bundesland',
  compareBundeslandLabel: 'Vergleichs-Bundesland',
  taxRateLabel: 'Grunderwerbsteuersatz',
  officialRateNote: 'Aktueller Landessatz',
  editTaxRate: 'Satz anpassen',
  resetRate: 'Amtlichen Satz laden',
  notarLabel: 'Notar & Grundbuch',
  notarModePct: '% vom Kaufpreis',
  notarModeEur: 'Betrag in €',
  maklerLabel: 'Maklerprovision (Käuferanteil)',
  maklerDirectSale: '0 % Privatverkauf',
  maklerStandardSplit: '3,57 % Standard',
  grundsteuerLabel: 'Geschätzte jährliche Grundsteuer',
  grundsteuerModeDirect: 'Direkt €/Jahr',
  grundsteuerModeHebesatz: 'Über Hebesatz schätzen',
  grundsteuerPerYear: '/ Jahr',
  grundsteuerPerMonth: '/ Monat',
  grundsteuerValueLabel: 'Grundsteuerwert (€)',
  steuermesszahlLabel: 'Steuermesszahl (%)',
  hebesatzLabel: 'Gemeinde-Hebesatz (%)',
  eigenkapitalLabel: 'Eigenkapital (optional)',
  eigenkapitalHint: 'Banken erwarten meist, dass die Kaufnebenkosten vollständig aus Eigenkapital gezahlt werden.',
  notesLabel: 'Szenario-Notizen (nur lokal im Browser)',
  notesPlaceholder: 'Optionale Notizen (keine Klarnamen, exakten Adressen, IBAN oder Steuernummern eingeben)...',
  kpiTotalCost: 'Gesamtkosten (Kaufpreis + Nebenkosten)',
  kpiKaufnebenkosten: 'Summe Kaufnebenkosten',
  kpiGrunderwerbsteuer: 'Grunderwerbsteuer',
  kpiStateDelta: 'Differenz zum Vergleichsland',
  kpiSavingsLabel: 'Ersparnis',
  kpiSurchargeLabel: 'Mehrkosten',
  kpiSameRateLabel: 'Identischer Steuersatz',
  breakdownTitle: 'Aufschlüsselung der Erwerbskosten',
  itemKaufpreis: 'Kaufpreis der Immobilie',
  itemGrunderwerbsteuer: 'Grunderwerbsteuer',
  itemNotarGrundbuch: 'Notarkosten & Grundbucheintrag',
  itemMaklerprovision: 'Maklerprovision',
  itemTotalNebenkosten: 'Kaufnebenkosten gesamt',
  itemTotalAcquisition: 'Gesamter Finanzierungs- & Kapitalbedarf',
  itemAnnualGrundsteuer: 'Laufende Grundsteuer pro Jahr',
  equitySummaryTitle: 'Eigenkapital & Finanzierungsbedarf',
  equityCoversFees: 'Eigenkapital deckt alle Kaufnebenkosten ab',
  equityShortfall: 'Fehlbetrag zur Deckung der Kaufnebenkosten',
  financingNeededLabel: 'Voraussichtlicher Darlehensbedarf',
  remainingForPriceLabel: 'Verbleibendes Eigenkapital für Kaufpreis',
  visualsTitle: 'Kostenstruktur & Bundesland-Vergleichsgrafik',
  chartBreakdownTitle: 'Zusammensetzung der Gesamtkosten',
  chartStatesTitle: 'Gesamtkosten im Vergleich aller 16 Bundesländer',
  chartStatesHint: 'Klicken Sie auf einen Balken, um das aktive Bundesland zu wechseln',
  schematicTitle: 'Struktur der Immobilien-Erwerbskosten in Deutschland',
  schematicSubtitle: 'Einmalige Kaufnebenkosten vs. laufende jährliche Grundsteuer',
  schematicUpfront: 'Einmalige Erwerbskosten',
  schematicRecurring: 'Laufende Besitzsteuer',
  tableTitle: 'Bundesland-Vergleich: Alle 16 Bundesländer im Überblick',
  tableSubtitle: 'Klicken Sie auf eine Zeile, um das Bundesland direkt zu übernehmen.',
  tableSearchPlaceholder: 'Bundesland oder Hauptstadt suchen...',
  filterAll: 'Alle 16 Länder',
  filterLow: '3,5 % – 5,0 %',
  filterMid: '5,5 % – 6,0 %',
  filterHigh: '6,5 %',
  colState: 'Bundesland',
  colRate: 'Steuersatz',
  colTransferTax: 'Grunderwerbsteuer',
  colNotarMakler: 'Notar + Makler',
  colTotalFees: 'Kaufnebenkosten',
  colTotalCost: 'Gesamtkosten',
  colGrundsteuerYr: 'Grundsteuer / Jahr',
  colDiffVsSelected: 'vs. Aktiv',
  colDiffVsCompare: 'vs. Vergleich',
  selectedMarker: 'Aktiv',
  compareMarker: 'Vergleich',
  savesText: 'Spart',
  higherText: 'Höher',
  equalText: 'Gleich',
  emptyFilterTitle: 'Keine Bundesländer entsprechen diesem Filter.',
  emptyFilterReset: 'Alle 16 Bundesländer anzeigen',
  actionsCopyLink: 'Link kopieren',
  actionsCopied: 'Link kopiert',
  actionsWhatsapp: 'WhatsApp',
  actionsExportCsv: 'CSV exportieren',
  actionsExportJson: 'JSON exportieren',
  actionsImportJson: 'JSON importieren',
  actionsPrint: 'Drucken',
  actionsReset: 'Zurücksetzen',
  importError: 'Ungültige JSON-Datei. Bitte verwenden Sie einen gültigen GrunderwerbCue-Export.',
  importSuccess: 'Szenario erfolgreich aus JSON geladen.',
  printSummaryHeader: 'GrunderwerbCue — Übersicht Grunderwerbsteuer & Kaufnebenkosten',
  editorialH2Rates: 'Wie sich die Grunderwerbsteuer zwischen den 16 Bundesländern unterscheidet',
  editorialH3LowVsHigh: 'Bayern (3,5 %) im Vergleich zu Bundesländern mit 6,5 %',
  editorialP1:
    'Die Grunderwerbsteuer wird in Deutschland von jedem Bundesland eigenständig festgelegt und auf den beurkundeten Kaufpreis erhoben. Bayern bietet mit 3,5 % den bundesweit niedrigsten Satz. Danach folgen die 5,0-%-Länder (Baden-Württemberg, Niedersachsen, Rheinland-Pfalz, Sachsen-Anhalt, Thüringen), die Gruppe mit 5,5 % bis 6,0 % (Bremen, Hamburg, Sachsen, Berlin, Hessen, Mecklenburg-Vorpommern) sowie die Spitzenreiter mit 6,5 % (Nordrhein-Westfalen, Brandenburg, Saarland, Schleswig-Holstein).',
  editorialP2:
    'Bei einem Kaufpreis von 450.000 € macht die Spanne zwischen 3,5 % und 6,5 % genau 13.500 € Unterschied allein bei der Steuer aus. Da Kaufnebenkosten üblicherweise aus dem Eigenkapital bezahlt werden müssen, beeinflusst der Standort direkt die benötigte Liquidität.',
  editorialH2Fees: 'Kaufnebenkosten (Notar, Grundbuch, Makler) & jährliche Grundsteuer',
  editorialH3NotarMakler: 'Notar & Grundbuch (~2,0 %) sowie Maklerprovision (0 % – 3,57 %)',
  editorialP3:
    'Neben der Grunderwerbsteuer fallen gesetzlich geregelte Gebühren für Beurkundung, Grundschuldbestellung und Eigentumsumschreibung im Grundbuch an (Richtwert meist ca. 1,5 % bis 2,0 %). Wird ein Makler eingeschaltet, gilt bei Wohnimmobilien in der Regel die hälftige Teilung der Provision (häufig 3,57 % inkl. MwSt. für Käufer); beim Direktkauf vom Eigentümer oder Bauträger ohne Makler liegt dieser Posten bei 0 %.',
  editorialH3Grundsteuer: 'Laufende Grundsteuer pro Jahr richtig einordnen',
  editorialP4:
    'Während die Grunderwerbsteuer einmalig beim Erwerb anfällt, ist die Grundsteuer eine jährlich wiederkehrende Kommunalsteuer auf Basis von Grundsteuerwert, Steuermesszahl und örtlichem Hebesatz. Die getrennte Darstellung verhindert, dass einmalige Erwerbsnebenkosten mit dauerhaften Bewirtschaftungskosten vermischt werden.',
  editorialH2Compare: 'Den Bundesland-Vergleich für die Budgetplanung nutzen',
  editorialP5:
    'Die Vergleichstabelle zeigt für jedes der 16 Bundesländer den exakten Euro-Unterschied (Δ €) bei identischem Kaufpreis, Notar- und Makleransatz. Mit einem Klick auf eine Tabellenzeile lässt sich jedes Bundesland sofort als aktives Szenario testen.',
  faqTitle: 'Häufig gestellte Fragen (FAQ)',
  faqs: [
    {
      question: 'Kann die Grunderwerbsteuer über den Immobilienkredit mitfinanziert werden?',
      answer:
        'In der Regel verlangen deutsche Banken, dass Käufer sämtliche Kaufnebenkosten (Grunderwerbsteuer, Notar, Grundbuch, Makler) aus vorhandenem Eigenkapital bezahlen. Eine 110-%-Vollfinanzierung ist deutlich seltener und meist mit höheren Zinssätzen verbunden.',
    },
    {
      question: 'Wie wird die Maklerprovision zwischen Käufer und Verkäufer aufgeteilt?',
      answer:
        'Seit Ende 2020 gilt beim Kauf von Wohnungen und Einfamilienhäusern durch Verbraucher das Prinzip der mindestens hälftigen Teilung (meist 3,57 % inkl. MwSt. je Seite). Bei provisionsfreien Direktkäufen lässt sich die Maklerprovision im Rechner direkt auf 0 % stellen.',
    },
    {
      question: 'Worin liegt der Unterschied zwischen Grunderwerbsteuer und Grundsteuer?',
      answer:
        'Die Grunderwerbsteuer wird einmalig beim Immobilienkauf fällig. Die Grundsteuer ist dagegen eine laufende jährliche Steuer an die jeweilige Gemeinde für den Grundbesitz.',
    },
    {
      question: 'Werden meine Eingaben auf einen Server hochgeladen?',
      answer:
        'Nein. GrunderwerbCue rechnet zu 100 % lokal in Ihrem Browser ohne Server, Datenbank oder KI-API-Aufrufe. Eingaben bleiben im lokalen Speicher (localStorage) bzw. in lokal erzeugten Export- und Link-Parametern (#k=...).',
    },
  ],
  disclaimerText: EN_BUNDLE.disclaimerText,
  footerCopyright: 'GrunderwerbCue · Deterministischer Immobilien-Nebenkostenrechner (100 % Browser)',
};

const ES_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — Impuesto de Compra en Alemania (16 Bundesländer)',
  seoDescription:
    'Calcula la Grunderwerbsteuer en los 16 estados federados de Alemania (3,5 %–6,5 %), Notar & Grundbuch, Maklerprovision, Grundsteuer anual y comparativa entre Bundesländer.',
  navCalculator: 'Calculadora',
  navStates: '16 Estados',
  navVisuals: 'Gráficos',
  navGuide: 'Guía Fiscal',
  navFaq: 'FAQ',
  languageLabel: 'Idioma',
  heroEyebrow: '100 % en el Navegador · 16 Bundesländer · Enfoque Bilingüe DE / EN',
  heroTitle: 'Calculadora de Grunderwerbsteuer y Kaufnebenkosten (16 Estados)',
  heroSubtitle:
    'Calcula el impuesto de transmisiones inmobiliarias en los 16 Bundesländer (3,5 %–6,5 %), gastos de Notar y Grundbuch, Maklerprovision, Grundsteuer anual y ahorro entre estados.',
  presetsLabel: 'Escenarios Rápidos',
  presetBavaria: 'Baviera Impuesto Bajo 450.000 € (3,5 %)',
  presetNrw: 'NRW Impuesto Alto 450.000 € (6,5 %)',
  presetBerlin: 'Apartamento Berlín 520.000 € (6,0 %)',
  presetDirect: 'Venta Directa Sin Makler 380.000 € (0 %)',
  purchasePriceLabel: 'Precio de Compra (Kaufpreis)',
  bundeslandLabel: 'Estado Federado (Bundesland)',
  compareBundeslandLabel: 'Comparar con (Bundesland de referencia)',
  taxRateLabel: 'Tipo de Grunderwerbsteuer',
  officialRateNote: 'Tasa oficial del estado',
  editTaxRate: 'Editar tasa',
  resetRate: 'Restaurar tasa oficial',
  notarLabel: 'Notar & Grundbuch (Notaría y Registro)',
  notarModePct: '% del Precio',
  notarModeEur: 'Importe fijo €',
  maklerLabel: 'Comisión Inmobiliaria (Maklerprovision)',
  maklerDirectSale: '0 % Sin agente',
  maklerStandardSplit: '3,57 % Estándar',
  grundsteuerLabel: 'Estimación de Grundsteuer Anual',
  grundsteuerModeDirect: 'Directo €/año',
  grundsteuerModeHebesatz: 'Estimar por Hebesatz',
  grundsteuerPerYear: '/ año',
  grundsteuerPerMonth: '/ mes',
  grundsteuerValueLabel: 'Valor catastral (Grundsteuerwert €)',
  steuermesszahlLabel: 'Steuermesszahl (%)',
  hebesatzLabel: 'Hebesatz municipal (%)',
  eigenkapitalLabel: 'Capital Propio (Eigenkapital, opcional)',
  eigenkapitalHint: 'Los bancos alemanes suelen exigir pagar los Kaufnebenkosten con Eigenkapital propio.',
  notesLabel: 'Notas del Escenario (Solo Navegador)',
  notesPlaceholder: 'Notas de planificación (no introduzcas nombres reales, direcciones exactas, IBAN o NIF)...',
  kpiTotalCost: 'Coste Total de Adquisición (Gesamtkosten)',
  kpiKaufnebenkosten: 'Total Gastos Accesorios (Kaufnebenkosten)',
  kpiGrunderwerbsteuer: 'Grunderwerbsteuer',
  kpiStateDelta: 'Diferencia frente al Estado Comparado',
  kpiSavingsLabel: 'Ahorro',
  kpiSurchargeLabel: 'Sobrecoste',
  kpiSameRateLabel: 'Misma tasa impositiva',
  breakdownTitle: 'Desglose de Costes de Adquisición',
  itemKaufpreis: 'Precio de Compra (Kaufpreis)',
  itemGrunderwerbsteuer: 'Impuesto de Transmisiones (Grunderwerbsteuer)',
  itemNotarGrundbuch: 'Notaría y Registro (Notar & Grundbuch)',
  itemMaklerprovision: 'Corretaje Inmobiliario (Maklerprovision)',
  itemTotalNebenkosten: 'Total Kaufnebenkosten',
  itemTotalAcquisition: 'Presupuesto Total de Compra',
  itemAnnualGrundsteuer: 'Impuesto Predial Anual (Grundsteuer)',
  equitySummaryTitle: 'Cobertura de Eigenkapital y Financiación',
  equityCoversFees: 'El Eigenkapital cubre todos los Kaufnebenkosten',
  equityShortfall: 'Déficit de efectivo para cubrir los Kaufnebenkosten',
  financingNeededLabel: 'Hipoteca Estimada Necesaria',
  remainingForPriceLabel: 'Capital restante para el Kaufpreis',
  visualsTitle: 'Estructura de Costes y Comparativa entre 16 Bundesländer',
  chartBreakdownTitle: 'Composición del Coste Total',
  chartStatesTitle: 'Coste Total de Adquisición en los 16 Bundesländer',
  chartStatesHint: 'Pulsa cualquier barra para seleccionar ese Bundesland',
  schematicTitle: 'Esquema de Costes al Comprar Vivienda en Alemania',
  schematicSubtitle: 'Gastos únicos de cierre (Kaufnebenkosten) frente a impuesto recurrente (Grundsteuer)',
  schematicUpfront: 'Costes Únicos de Compra',
  schematicRecurring: 'Coste Recurrente Anual',
  tableTitle: 'Comparativa de los 16 Bundesländer (Bundesland-Vergleich)',
  tableSubtitle: 'Pulsa cualquier fila para seleccionarlo al instante como estado activo.',
  tableSearchPlaceholder: 'Buscar estado o capital...',
  filterAll: 'Todos los 16 Estados',
  filterLow: '3,5 % – 5,0 %',
  filterMid: '5,5 % – 6,0 %',
  filterHigh: '6,5 %',
  colState: 'Bundesland',
  colRate: 'Tasa',
  colTransferTax: 'Grunderwerbsteuer',
  colNotarMakler: 'Notar + Makler',
  colTotalFees: 'Kaufnebenkosten',
  colTotalCost: 'Coste Total',
  colGrundsteuerYr: 'Grundsteuer / año',
  colDiffVsSelected: 'vs Activo',
  colDiffVsCompare: 'vs Comparado',
  selectedMarker: 'Activo',
  compareMarker: 'Comparado',
  savesText: 'Ahorra',
  higherText: 'Más caro',
  equalText: 'Igual',
  emptyFilterTitle: 'Ningún estado federado coincide con el filtro actual.',
  emptyFilterReset: 'Mostrar los 16 estados',
  actionsCopyLink: 'Copiar Enlace',
  actionsCopied: 'Enlace Copiado',
  actionsWhatsapp: 'WhatsApp',
  actionsExportCsv: 'Exportar CSV',
  actionsExportJson: 'Exportar JSON',
  actionsImportJson: 'Importar JSON',
  actionsPrint: 'Imprimir Informe',
  actionsReset: 'Restablecer',
  importError: 'Archivo JSON inválido. Exporta primero un escenario válido de GrunderwerbCue.',
  importSuccess: 'Escenario importado desde JSON.',
  printSummaryHeader: 'GrunderwerbCue — Informe de Compra Inmobiliaria en Alemania',
  editorialH2Rates: 'Cómo varía la Grunderwerbsteuer entre los 16 Bundesländer',
  editorialH3LowVsHigh: 'Por qué Bayern (3,5 %) marca una gran diferencia frente al 6,5 %',
  editorialP1:
    'En Alemania, cada uno de los 16 estados federados (Bundesländer) fija su propio tipo de Grunderwerbsteuer sobre el precio de compra ante notario (Kaufpreis). Bayern mantiene el tipo mínimo del 3,5 %, seguido por el tramo del 5,0 % (Baden-Württemberg, Niedersachsen, Rheinland-Pfalz, Sachsen-Anhalt, Thüringen), los estados del 5,5 % al 6,0 % (Bremen, Hamburg, Sachsen, Berlin, Hessen, Mecklenburg-Vorpommern) y el máximo del 6,5 % en Nordrhein-Westfalen, Brandenburg, Saarland y Schleswig-Holstein.',
  editorialP2:
    'Para una vivienda de 450.000 €, esa diferencia de 3 puntos porcentuales supone 13.500 € de ahorro o sobrecoste inmediato antes de sumar notaría o agencia.',
  editorialH2Fees: 'Desglose de Kaufnebenkosten y estimación de Grundsteuer anual',
  editorialH3NotarMakler: 'Notar & Grundbuch (~2,0 %) y Maklerprovision (0 % – 3,57 %)',
  editorialP3:
    'Además del impuesto de transmisiones, el comprador asume los honorarios notariales y registrales (Notar & Grundbuch, habitualmente entre el 1,5 % y el 2,0 %). Si interviene agencia inmobiliaria, el reparto habitual para el comprador es del 3,57 % (IVA incluido), aunque puede reducirse a 0 % en compraventas directas sin intermediario.',
  editorialH3Grundsteuer: 'Cómo estimar la Grundsteuer anual como gasto recurrente',
  editorialP4:
    'A diferencia de la Grunderwerbsteuer que se paga una sola vez al comprar, la Grundsteuer es el impuesto municipal anual de propiedad calculado mediante el valor catastral, la Steuermesszahl y el Hebesatz del municipio.',
  editorialH2Compare: 'Cómo interpretar la comparativa entre estados (Bundesland-Vergleich)',
  editorialP5:
    'La tabla comparativa muestra en euros el ahorro o sobrecoste exacto (Δ €) de comprar el mismo inmueble en un Bundesland frente a otro, manteniendo separados los costes de cierre únicos de los gastos anuales recurrentes.',
  faqTitle: 'Preguntas Frecuentes (FAQ)',
  faqs: [
    {
      question: '¿Se puede financiar la Grunderwerbsteuer dentro de la hipoteca en Alemania?',
      answer:
        'Por regla general, los bancos alemanes exigen que el comprador aporte con capital propio (Eigenkapital) el importe íntegro de los Kaufnebenkosten (Grunderwerbsteuer, Notar & Grundbuch y Maklerprovision).',
    },
    {
      question: '¿Cómo se reparte la Maklerprovision en Alemania?',
      answer:
        'En viviendas residenciales, la ley exige habitualmente un reparto equitativo cuando el agente actúa para ambas partes (p. ej. 3,57 % IVA incluido para el comprador). En compras directas sin agencia puedes fijarla en 0 %.',
    },
    {
      question: '¿Cuál es la diferencia entre Grunderwerbsteuer y Grundsteuer?',
      answer:
        'La Grunderwerbsteuer es un impuesto único al comprar el inmueble. La Grundsteuer es un tributo municipal anual que se abona cada año mientras se sea propietario.',
    },
    {
      question: '¿Se envían mis datos a algún servidor externo?',
      answer:
        'No. La calculadora funciona al 100 % en tu navegador sin backend ni llamadas a APIs de IA; tus escenarios se guardan únicamente en localStorage.',
    },
  ],
};

const FR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — Droits de Mutation Allemagne (16 Länder) & Frais',
  seoDescription:
    'Calculez la Grunderwerbsteuer dans les 16 Länder allemands (3,5 %–6,5 %), les frais de notaire, Maklerprovision, Grundsteuer annuelle et comparatif par Land.',
  navCalculator: 'Calculateur',
  navStates: '16 Länder',
  navVisuals: 'Graphiques',
  navGuide: 'Guide Fiscal',
  navFaq: 'FAQ',
  languageLabel: 'Langue',
  heroEyebrow: '100 % Navigateur · 16 Länder Allemands · Bilingue DE / EN',
  heroTitle: 'Calculateur Grunderwerbsteuer & Kaufnebenkosten (16 Länder)',
  heroSubtitle:
    'Simulez les droits de mutation immobilière en Allemagne (3,5 % à 6,5 %), frais de Notar & Grundbuch, Maklerprovision et Grundsteuer annuelle.',
  presetsLabel: 'Scénarios Rapides',
  purchasePriceLabel: 'Prix d’achat (Kaufpreis)',
  bundeslandLabel: 'Land fédéral (Bundesland)',
  compareBundeslandLabel: 'Comparer avec',
  taxRateLabel: 'Taux Grunderwerbsteuer',
  notarLabel: 'Notar & Grundbuch (Notaire & Cadastre)',
  maklerLabel: 'Commission d’agence (Maklerprovision)',
  grundsteuerLabel: 'Grundsteuer annuelle estimée',
  eigenkapitalLabel: 'Apport personnel (Eigenkapital, optionnel)',
  kpiTotalCost: 'Coût Total d’Acquisition',
  kpiKaufnebenkosten: 'Total Frais Annexes (Kaufnebenkosten)',
  kpiStateDelta: 'Écart vs Land de comparaison',
  tableTitle: 'Comparatif des 16 Bundesländer',
  actionsCopyLink: 'Copier le lien',
  actionsCopied: 'Lien copié',
  actionsExportCsv: 'Exporter CSV',
  actionsExportJson: 'Exporter JSON',
  actionsImportJson: 'Importer JSON',
  actionsPrint: 'Imprimer',
  actionsReset: 'Réinitialiser',
  faqTitle: 'Questions Fréquentes',
};

const PT_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — Imposto Imobiliário Alemanha (16 Bundesländer)',
  seoDescription:
    'Calcule a Grunderwerbsteuer nos 16 estados alemães (3,5%–6,5%), Notar & Grundbuch, Maklerprovision, Grundsteuer anual e comparação entre estados.',
  navCalculator: 'Calculadora',
  navStates: '16 Estados',
  navVisuals: 'Gráficos',
  navGuide: 'Guia Fiscal',
  navFaq: 'FAQ',
  languageLabel: 'Idioma',
  heroEyebrow: '100% no Navegador · 16 Bundesländer · Foco Bilíngue DE / EN',
  heroTitle: 'Calculadora de Grunderwerbsteuer e Kaufnebenkosten (16 Estados)',
  heroSubtitle:
    'Simule o imposto de transmissão imobiliária na Alemanha (3,5% a 6,5%), custos de Notar & Grundbuch, Maklerprovision e Grundsteuer anual.',
  presetsLabel: 'Cenários Rápidos',
  purchasePriceLabel: 'Preço de Compra (Kaufpreis)',
  bundeslandLabel: 'Estado Federal (Bundesland)',
  compareBundeslandLabel: 'Comparar com',
  taxRateLabel: 'Taxa Grunderwerbsteuer',
  notarLabel: 'Notar & Grundbuch (Cartório e Registro)',
  maklerLabel: 'Corretagem (Maklerprovision)',
  grundsteuerLabel: 'Grundsteuer Anual Estimada',
  eigenkapitalLabel: 'Capital Próprio (Eigenkapital, opcional)',
  kpiTotalCost: 'Custo Total de Aquisição',
  kpiKaufnebenkosten: 'Total Kaufnebenkosten',
  kpiStateDelta: 'Diferença vs Estado Comparado',
  tableTitle: 'Comparativo dos 16 Bundesländer',
  actionsCopyLink: 'Copiar Link',
  actionsCopied: 'Link Copiado',
  actionsExportCsv: 'Exportar CSV',
  actionsExportJson: 'Exportar JSON',
  actionsImportJson: 'Importar JSON',
  actionsPrint: 'Imprimir',
  actionsReset: 'Redefinir',
  faqTitle: 'Perguntas Frequentes',
};

const AR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — حاسبة ضريبة العقار في ألمانيا (16 ولاية)',
  seoDescription:
    'احسب ضريبة نقل الملكية العقارية (Grunderwerbsteuer) في جميع الولايات الألمانية الـ16 وتكاليف الشراء الإضافية والموثق والسمسار والضريبة العقارية السنوية.',
  navCalculator: 'الحاسبة',
  navStates: '16 ولاية',
  navVisuals: 'الرسوم',
  navGuide: 'الدليل',
  navFaq: 'الأسئلة',
  languageLabel: 'اللغة',
  heroEyebrow: '100% داخل المتصفح · جميع الولايات الألمانية الـ 16 · ثنائي اللغة DE / EN',
  heroTitle: 'حاسبة ضريبة شراء العقار في ألمانيا وتكاليف الشراء الإضافية',
  heroSubtitle:
    'احسب ضريبة Grunderwerbsteuer في الولايات الألمانية الـ 16 (3.5% إلى 6.5%) ورسوم الموثق والسجل العقاري وعمولة السمسار وضريبة Grundsteuer السنوية.',
  presetsLabel: 'سيناريوهات سريعة',
  purchasePriceLabel: 'سعر الشراء (Kaufpreis)',
  bundeslandLabel: 'الولاية الاتحادية (Bundesland)',
  compareBundeslandLabel: 'المقارنة مع ولاية',
  taxRateLabel: 'نسبة ضريبة نقل الملكية',
  notarLabel: 'الموثق والسجل العقاري (Notar & Grundbuch)',
  maklerLabel: 'عمولة الوسيط العقاري (Maklerprovision)',
  grundsteuerLabel: 'ضريبة العقار السنوية التقديرية (Grundsteuer)',
  eigenkapitalLabel: 'رأس المال الذاتي (Eigenkapital - اختياري)',
  kpiTotalCost: 'التكلفة الإجمالية للشراء',
  kpiKaufnebenkosten: 'إجمالي التكاليف الإضافية',
  kpiStateDelta: 'الفرق مقارنة بولاية المقارنة',
  tableTitle: 'مقارنة الولايات الألمانية الـ 16',
  actionsCopyLink: 'نسخ الرابط',
  actionsCopied: 'تم النسخ',
  actionsExportCsv: 'تصدير CSV',
  actionsExportJson: 'تصدير JSON',
  actionsImportJson: 'استيراد JSON',
  actionsPrint: 'طباعة التقرير',
  actionsReset: 'إعادة تعيين',
  faqTitle: 'الأسئلة الشائعة',
};

const HI_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — जर्मनी प्रॉपर्टी टैक्स कैलकुलेटर (16 राज्य)',
  seoDescription:
    'सभी 16 जर्मन राज्यों के लिए Grunderwerbsteuer (3.5%–6.5%), Notar & Grundbuch, Maklerprovision और वार्षिक Grundsteuer की गणना और तुलना करें।',
  navCalculator: 'कैलकुलेटर',
  navStates: '16 राज्य',
  navVisuals: 'चार्ट',
  navGuide: 'गाइड',
  navFaq: 'FAQ',
  languageLabel: 'भाषा',
  heroEyebrow: '100% क्लाइंट-साइड · सभी 16 जर्मन राज्य · DE / EN द्विभाषी',
  heroTitle: 'जर्मन Grunderwerbsteuer और Kaufnebenkosten कैलकुलेटर',
  heroSubtitle:
    'सभी 16 जर्मन राज्यों में संपत्ति हस्तांतरण कर (3.5%–6.5%), नोटरी, ब्रोकर कमीशन और वार्षिक Grundsteuer की गणना और तुलना करें।',
  purchasePriceLabel: 'खरीद मूल्य (Kaufpreis)',
  bundeslandLabel: 'संघीय राज्य (Bundesland)',
  compareBundeslandLabel: 'तुलना राज्य',
  kpiTotalCost: 'कुल खरीद लागत',
  kpiKaufnebenkosten: 'कुल अतिरिक्त लागत (Kaufnebenkosten)',
  tableTitle: '16 Bundesländer तुलना तालिका',
  actionsCopyLink: 'लिंक कॉपी करें',
  actionsCopied: 'कॉपी हो गया',
  actionsExportCsv: 'CSV निर्यात',
  actionsExportJson: 'JSON निर्यात',
  actionsImportJson: 'JSON आयात',
  actionsPrint: 'प्रिंट रिपोर्ट',
  actionsReset: 'रीसेट',
};

const RU_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — Налог на покупку недвижимости в Германии (16 земель)',
  seoDescription:
    'Калькулятор Grunderwerbsteuer во всех 16 федеральных землях Германии (3,5%–6,5%), Notar & Grundbuch, Maklerprovision, годовой Grundsteuer и сравнение земель.',
  navCalculator: 'Калькулятор',
  navStates: '16 земель',
  navVisuals: 'Графики',
  navGuide: 'Справка',
  navFaq: 'FAQ',
  languageLabel: 'Язык',
  heroEyebrow: '100% в браузере · 16 федеральных земель · DE / EN',
  heroTitle: 'Калькулятор Grunderwerbsteuer и Kaufnebenkosten (16 земель Германии)',
  heroSubtitle:
    'Расчет налога на переход права собственности (3,5%–6,5%), услуг нотариуса и поземельного реестра, комиссии маклера и годового Grundsteuer.',
  purchasePriceLabel: 'Стоимость объекта (Kaufpreis)',
  bundeslandLabel: 'Федеральная земля (Bundesland)',
  compareBundeslandLabel: 'Сравнить с землей',
  kpiTotalCost: 'Итоговая стоимость покупки',
  kpiKaufnebenkosten: 'Итого сопутствующие расходы',
  tableTitle: 'Сравнение всех 16 федеральных земель',
  actionsCopyLink: 'Копировать ссылку',
  actionsCopied: 'Скопировано',
  actionsExportCsv: 'Экспорт CSV',
  actionsExportJson: 'Экспорт JSON',
  actionsImportJson: 'Импорт JSON',
  actionsPrint: 'Печать',
  actionsReset: 'Сброс',
};

const ZH_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — 德国16州房产购置税与购房附加费计算器',
  seoDescription:
    '计算德国16个联邦州的房产购置税 (Grunderwerbsteuer 3.5%–6.5%)、公证与土地登记费、中介费及年度房产税，并支持各州成本对比。',
  navCalculator: '计算器',
  navStates: '16州对比',
  navVisuals: '图表',
  navGuide: '税务指南',
  navFaq: '常见问题',
  languageLabel: '语言',
  heroEyebrow: '100% 本地浏览器运行 · 德国16个联邦州 · 德英双语支持',
  heroTitle: '德国房产购置税 (Grunderwerbsteuer) 与购房附加费计算器',
  heroSubtitle:
    '实时计算德国16个联邦州房产购置税（3.5% 至 6.5%）、公证与土地登记费 (Notar & Grundbuch)、中介费 (Maklerprovision) 及年度房产税 (Grundsteuer)。',
  presetsLabel: '快速场景',
  purchasePriceLabel: '购房价格 (Kaufpreis)',
  bundeslandLabel: '联邦州 (Bundesland)',
  compareBundeslandLabel: '对比州',
  taxRateLabel: '购置税率',
  notarLabel: '公证与土地登记 (Notar & Grundbuch)',
  maklerLabel: '房产中介费 (Maklerprovision)',
  grundsteuerLabel: '预估年度房产税 (Grundsteuer)',
  eigenkapitalLabel: '自有资金 / 首付 (Eigenkapital，可选)',
  kpiTotalCost: '购房总成本 (Gesamtkosten)',
  kpiKaufnebenkosten: '附加费用总计 (Kaufnebenkosten)',
  kpiStateDelta: '与对比州成本差异',
  tableTitle: '德国16个联邦州成本对比表',
  actionsCopyLink: '复制分享链接',
  actionsCopied: '已复制链接',
  actionsExportCsv: '导出 CSV',
  actionsExportJson: '导出 JSON',
  actionsImportJson: '导入 JSON',
  actionsPrint: '打印报告',
  actionsReset: '重置',
  faqTitle: '常见问题',
};

const JA_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  seoTitle: 'GrunderwerbCue — ドイツ不動産取得税 (16州) ＆ 購入諸費用計算機',
  seoDescription:
    'ドイツ全16州の不動産取得税 (Grunderwerbsteuer 3.5%–6.5%)、公証人・登記費用、仲介手数料、年間固定資産税と州別コスト比較を計算。',
  navCalculator: '計算機',
  navStates: '16州比較',
  navVisuals: 'チャート',
  navGuide: '税制ガイド',
  navFaq: 'FAQ',
  languageLabel: '言語',
  heroEyebrow: '100% ブラウザ完結 · ドイツ全16州対応 · DE / EN バイリンガル',
  heroTitle: 'ドイツ不動産取得税 (Grunderwerbsteuer) ＆ 購入諸費用計算機',
  heroSubtitle:
    'ドイツ全16州の不動産取得税（3.5%〜6.5%）、公証人・登記費用（Notar & Grundbuch）、仲介手数料、年間固定資産税（Grundsteuer）を即時比較。',
  presetsLabel: 'クイックプリセット',
  purchasePriceLabel: '物件購入価格 (Kaufpreis)',
  bundeslandLabel: '連邦州 (Bundesland)',
  compareBundeslandLabel: '比較対象の州',
  taxRateLabel: '不動産取得税率',
  notarLabel: '公証人・土地登記費用 (Notar & Grundbuch)',
  maklerLabel: '仲介手数料 (Maklerprovision)',
  grundsteuerLabel: '年間固定資産税の目安 (Grundsteuer)',
  eigenkapitalLabel: '自己資金 (Eigenkapital・任意)',
  kpiTotalCost: '総取得コスト (Gesamtkosten)',
  kpiKaufnebenkosten: '購入諸費用合計 (Kaufnebenkosten)',
  kpiStateDelta: '比較州との差額',
  tableTitle: 'ドイツ全16州コスト比較表',
  actionsCopyLink: '共有リンクをコピー',
  actionsCopied: 'コピーしました',
  actionsExportCsv: 'CSV出力',
  actionsExportJson: 'JSON出力',
  actionsImportJson: 'JSON読込',
  actionsPrint: '印刷',
  actionsReset: 'リセット',
  faqTitle: 'よくある質問',
};

export const TRANSLATIONS: Record<SupportedLang, TranslationBundle> = {
  en: EN_BUNDLE,
  de: DE_BUNDLE,
  es: ES_BUNDLE,
  fr: FR_BUNDLE,
  pt: PT_BUNDLE,
  ar: AR_BUNDLE,
  hi: HI_BUNDLE,
  ru: RU_BUNDLE,
  zh: ZH_BUNDLE,
  ja: JA_BUNDLE,
};
