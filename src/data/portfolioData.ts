/**
 * ============================================================================
 * CENTRÁLNÍ KONFIGURACE PORTFOLIA — ING. JAN KNOP-KOSTKA
 * ============================================================================
 * Reálná data: CV Ing. Jan Knop-Kostka, projekt Ekonometrie v Pythonu (VŠB-TUO),
 * Fundamentální analýza Coca-Cola Company (VŠB-TUO, 2025), Diplomová práce VaR (2026)
 * a sekce AI v mé praxi.
 * ============================================================================
 */
const ASSET_BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
export type ProjectCategory = 'all' | 'econometrics' | 'valuation' | 'risk';

export interface ProjectPdfPreview {
  subtitle: string;
  authorNote: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTable: {
    headers: string[];
    rows: string[][];
  };
}

export interface UniversityProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  /** True = smyšlená/ukázková data -> zobrazí se výrazně rudým písmem */
  isPlaceholder: boolean;
  kicker: string;
  title: string;
  summary: string;
  keyMetricValue: string;
  keyMetricLabel: string;
  secondaryMetricValue: string;
  secondaryMetricLabel: string;
  tools: string[];
  executiveSummary: string;
  diagnosticToggleLabel: string;
  diagnosticDetails: {
    step: string;
    note: string;
  }[];
  visualType: 'econometrics-real-estate' | 'fundamental-coca-cola' | 'var-sensitivity';
  externalPdfUrl?: string;
  pdfButtonLabel?: string;
  pdfPreview: ProjectPdfPreview;
}

export interface ExcelCapability {
  code: string;
  title: string;
  detail: string;
  toolsLine: string;
}

export interface DomainSkillItem {
  name: string;
  level: string;
  proficiency: number;
  maxProficiency: number;
  detail: string;
}

export interface LanguageItem {
  name: string;
  cefr: string;
  levelIndex: number;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  detail: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  courses: string;
}

export interface AiPracticeStep {
  code: string;
  phase: string;
  title: string;
  description: string;
}

export const PROFILE = {
  brandName: 'Jan Knop-Kostka',
  fullName: 'Ing. Jan Knop-Kostka',
  role: 'Junior Financial & Risk Analyst | Finanční modelování, data & AI v praxi',
  location: 'Brno, Česká republika · Absolvent VŠB-TUO (obor Finance)',
  heroHeadline: 'Převádím finanční data v jasná rozhodnutí a ověřené modely.',
  heroDescription:
    'Absolvent oboru Finance na VŠB-TUO s praxí datového analytika v R a zkušeností finančního poradce pro více než 100 klientů. Pomocí Excelu, Pythonu a kriticky ověřených AI postupů měním rozsáhlé datasety a výkazy v přesné analýzy, které šetří čas vedení.',
  portraitUrl: `${ASSET_BASE}assets/aistudio/Foto__ivotopis_038747cd.jpg`,
  portraitAlt: 'Ing. Jan Knop-Kostka, Junior Financial & Risk Analyst',
  email: 'jan.knop-kostka@seznam.cz',
  linkedinUrl: 'https://www.linkedin.com/in/jan-knop-kostka-42b8ba34a/',
};

export const HERO_METRICS = [
  {
    value: 'Excel & Python',
    label: 'Finanční modelování (DCF, VaR), maticová algebra a ekonometrie v statsmodels',
  },
  {
    value: 'Oceňování & Riziko',
    label: 'Odhady vnitřní hodnoty firem, kvantifikace rizik (VaR) a rozbor účetních výkazů',
  },
  {
    value: 'AI v analytice',
    label: 'Rychlejší příprava skriptů a přehledných výstupů s důsledným ověřením metodiky',
  },
  {
    value: 'Angličtina',
    label: 'Kompletní ekonometrický projekt v AJ, práce s výkazy US GAAP a daty FRED',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Všechny projekty' },
  { id: 'risk', label: 'Rizikové modelování' },
  { id: 'valuation', label: 'Fundamentální analýza & Oceňování' },
  { id: 'econometrics', label: 'Ekonometrie & Python' },
];

export interface QuarterlyMacroRow {
  period: string;
  y: number;
  x1: number;
  x2: number;
  x3: number;
  x4: number;
}

/** Reálný čtvrtletní dataset z přílohy A.6 práce (2017 Q3 – 2024 Q4, N = 30) */
export const REAL_ESTATE_DATASET: QuarterlyMacroRow[] = [
  { period: '2017Q3', y: 122.4, x1: 29050, x2: 2.0, x3: 2.9, x4: 2.5 },
  { period: '2017Q4', y: 124.8, x1: 31646, x2: 2.1, x3: 2.8, x4: 2.4 },
  { period: '2018Q1', y: 128.5, x1: 30265, x2: 2.3, x3: 3.4, x4: 2.0 },
  { period: '2018Q2', y: 131.2, x1: 31051, x2: 2.4, x3: 2.9, x4: 2.3 },
  { period: '2018Q3', y: 133.7, x1: 31516, x2: 2.6, x3: 2.7, x4: 2.4 },
  { period: '2018Q4', y: 135.9, x1: 32051, x2: 2.7, x3: 2.8, x4: 2.1 },
  { period: '2019Q1', y: 138.4, x1: 32466, x2: 2.8, x3: 2.6, x4: 2.7 },
  { period: '2019Q2', y: 141.0, x1: 33072, x2: 2.7, x3: 2.6, x4: 2.9 },
  { period: '2019Q3', y: 143.6, x1: 33697, x2: 2.6, x3: 2.7, x4: 2.8 },
  { period: '2019Q4', y: 145.8, x1: 34078, x2: 2.5, x3: 2.9, x4: 3.2 },
  { period: '2020Q1', y: 147.2, x1: 34611, x2: 2.4, x3: 3.0, x4: 3.6 },
  { period: '2020Q2', y: 148.9, x1: 34276, x2: 2.3, x3: 3.7, x4: 3.1 },
  { period: '2020Q3', y: 150.5, x1: 35402, x2: 2.2, x3: 3.8, x4: 3.3 },
  { period: '2020Q4', y: 152.7, x1: 36176, x2: 2.1, x3: 3.1, x4: 3.2 },
  { period: '2021Q1', y: 156.3, x1: 37297, x2: 2.2, x3: 3.2, x4: 2.3 },
  { period: '2021Q2', y: 160.8, x1: 38277, x2: 2.5, x3: 2.9, x4: 2.8 },
  { period: '2021Q3', y: 165.9, x1: 38900, x2: 3.0, x3: 2.8, x4: 3.4 },
  { period: '2021Q4', y: 171.2, x1: 39306, x2: 3.5, x3: 2.6, x4: 3.6 },
  { period: '2022Q1', y: 178.5, x1: 39932, x2: 4.0, x3: 2.5, x4: 11.1 },
  { period: '2022Q2', y: 185.9, x1: 40086, x2: 4.8, x3: 2.5, x4: 17.5 },
  { period: '2022Q3', y: 191.7, x1: 40317, x2: 5.5, x3: 2.6, x4: 18.0 },
  { period: '2022Q4', y: 196.4, x1: 41298, x2: 5.9, x3: 2.7, x4: 15.1 },
  { period: '2023Q1', y: 197.2, x1: 41338, x2: 6.0, x3: 2.8, x4: 12.7 },
  { period: '2023Q2', y: 198.5, x1: 43305, x2: 5.9, x3: 2.7, x4: 9.7 },
  { period: '2023Q3', y: 199.3, x1: 42678, x2: 5.7, x3: 2.6, x4: 8.0 },
  { period: '2023Q4', y: 200.1, x1: 46013, x2: 5.6, x3: 2.6, x4: 7.0 },
  { period: '2024Q1', y: 201.5, x1: 44047, x2: 5.5, x3: 2.7, x4: 3.3 },
  { period: '2024Q2', y: 203.2, x1: 45889, x2: 5.3, x3: 2.8, x4: 2.6 },
  { period: '2024Q3', y: 204.7, x1: 45464, x2: 5.1, x3: 2.9, x4: 2.4 },
  { period: '2024Q4', y: 206.3, x1: 49229, x2: 4.9, x3: 3.0, x4: 2.4 },
];

export const PROJECTS: UniversityProject[] = [
  {
    id: 'risk-var-models',
    category: 'risk',
    isPlaceholder: false,
    kicker: 'Diplomová práce · Katedra financí VŠB-TUO · Vedoucí: doc. Ing. Miroslav Čulík, Ph.D. · Ostrava 2026',
    title: 'Kvantifikace tržního rizika portfolia akcií pomocí metody Value at Risk',
    summary:
      'Srovnání parametrického a dvou neparametrických přístupů výpočtu 1denního VaR v Excelu na 5 amerických akciích (AAPL, BKNG, NFLX, PEP, TMO; expozice 100 000 USD) za 1 255 obchodních dní (2020–2025).',
    executiveSummary:
      'Na 95% hladině dávají všechny tři metody shodný odhad rizika (1 889–2 031 USD, rozdíl jen 142 USD); nad hranicí 98 % se však parametrický model (3 207 USD) rozchází s realitou tlustých chvostů, kde bootstrapping dosahuje až 4 833 USD.',
    diagnosticToggleLabel: 'Jak jsem v Excelu ověřil robustnost & tlusté chvosty',
    diagnosticDetails: [
      {
        step: 'Testování normality (Histogramy & Q-Q grafy)',
        note: 'Q-Q grafy odhalily výrazné tlusté chvosty u růstových titulů (Netflix s propady −24,6 % a −43,3 %, Booking, TMO), zatímco PepsiCo (σ = 1,117 %) plnilo roli stabilizátoru.',
      },
      {
        step: 'Maticový výpočet vs. resampling v Excelu',
        note: 'Kovarianční matice 5×5 (SOUČIN.MATIC + TRANSPOZICE) byla konfrontována s historickou simulací (PERCENTIL.INC) a 1 254 iteracemi bootstrappingu (RANDBETWEEN + XLOOKUP).',
      },
      {
        step: 'Citlivostní analýza & zajištění',
        note: 'Analýza napříč hladinami 90–99,5 % určila bod zlomu nad 98 % a vyústila v konkrétní návrh zajištění (put opce, indexové futures, VaR stop-loss limity).',
      },
    ],
    keyMetricValue: '1 889 – 2 031 USD',
    keyMetricLabel: '1denní VaR na hladině 95 % (rozpětí 3 metod při expozici 100 000 USD)',
    secondaryMetricValue: '4 833 vs. 3 207 USD',
    secondaryMetricLabel: '99,5% VaR: Bootstrapping vs. Variančně-kovarianční metoda (tlusté chvosty)',
    tools: [
      'Microsoft Excel (SOUČIN.MATIC, XLOOKUP)',
      'Variančně-kovarianční metoda',
      'Historická simulace',
      'Bootstrapping & Q-Q analýza',
    ],
    visualType: 'var-sensitivity',
    externalPdfUrl: `${ASSET_BASE}assets/aistudio/Diplomov__pr_ce_a11a5d5a.pdf`,
    pdfButtonLabel: 'Otevřít celou studii (PDF · 52 stran)',
    pdfPreview: {
      subtitle: 'Diplomová práce — Ekonomická fakulta VŠB-TUO, Katedra financí (Bc. Jan Knop-Kostka, 2026)',
      authorNote: 'Vedoucí práce: doc. Ing. Miroslav Čulík, Ph.D. · Data: Yahoo Finance (září 2020 – září 2025, 1 255 obchodních dní).',
      sections: [
        {
          heading: '1. Složení portfolia, kovarianční matice a test normality',
          body: 'Modelové portfolio o hodnotě 100 000 USD bylo rovnoměrně rozděleno po 20 % ($20 000) mezi Apple (σ = 1,800 %), Booking (σ = 2,080 %), Netflix (σ = 2,833 %; extrémní propady −24,6 % a −43,3 %), PepsiCo (σ = 1,117 %; defenzivní kotva) a Thermo Fisher Scientific (σ = 1,690 %). Histogramy a Q-Q grafy odhalily tlusté chvosty u růstových titulů, zatímco PepsiCo se nejvíce blížilo normalitě. Všechny prvky 5×5 kovarianční matice vyšly kladně (nejsilnější vazba Apple–Netflix: 0,000206, nejslabší Netflix–PepsiCo: 0,000028).',
        },
        {
          heading: '2. Srovnání metod VaR a citlivostní analýza',
          body: 'Na standardní 95% hladině spolehlivosti jsou výsledky vysoce konzistentní s rozptylem pouze 142 USD: variančně-kovarianční metoda 2 031 USD, bootstrapping 1 943 USD a historická simulace 1 889 USD. K zlomu dochází nad hladinou 98 %, kde neparametrické modely na 99,5% hladině zachycují šoky let 2020 a 2022 (bootstrapping 4 833 USD, historická simulace 4 257 USD), zatímco parametrický model riziko vlivem předpokladu normality podhodnocuje (3 207 USD).',
        },
        {
          heading: '3. Doporučení pro řízení tržního rizika',
          body: 'Pro konzervativní alokaci kapitálových rezerv na 95% hladině je vhodný parametrický VaR ($2 031), pro vyvážené monitorování bootstrapping ($1 943). K eliminaci extrémních rizik práce navrhuje zajištění pomocí prodejních (put) opcí nebo indexových futures, nastavení VaR stop-loss limitů a širší sektorovou diverzifikaci mimo technologie.',
        },
      ],
      keyTable: {
        headers: ['Metoda kvantifikace 1d VaR', 'Hladina 95 % ($100 tis.)', 'Hladina 99,5 % (extrémy)', 'Interpretace v diplomové práci'],
        rows: [
          ['Variančně-kovarianční metoda', '2 031 USD (2,03 %)', '3 207 USD (3,21 %)', 'Nejkonzervativnější na 95 %, podhodnocuje tlusté chvosty'],
          ['Historická simulace', '1 889 USD (1,89 %)', '4 257 USD (4,26 %)', 'Plně absorbuje historické propady let 2020 a 2022'],
          ['Bootstrapping (1 254 iterací)', '1 943 USD (1,94 %)', '4 833 USD (4,83 %)', 'Nejvyváženější na 95 %, nejbezpečnější pro extrémy'],
        ],
      },
    },
  },
  {
    id: 'fundamental-coca-cola',
    category: 'valuation',
    isPlaceholder: false,
    kicker: 'Seminární práce · Fundamentální analýza & Oceňování · VŠB-TUO · 2025 (spoluautorství)',
    title: 'Fundamentální analýza The Coca-Cola Company (NYSE: KO) a odhad vnitřní hodnoty',
    summary:
      'Rozsáhlá 43stránková studie propojující makroekonomiku USA (FRED, BLS, Fed), rozbor výkazů US GAAP (2021–2024), bonitní/bankrotní modely a ocenění akcie pomocí 4 nezávislých metod.',
    executiveSummary:
      'Všechny 4 oceňovací modely (5,75–59,3 USD; syntéza 30–35 USD) vycházejí výrazně pod tržním kurzem 70 USD — firma je finančně zdravá (Z-skóre 3,85), avšak akcie se jevila nadhodnocená (akademická studie z r. 2025, nikoliv investiční poradenství).',
    diagnosticToggleLabel: 'Jak jsem ověřil modely ocenění & kvalitu výkazů',
    diagnosticDetails: [
      {
        step: 'Křížová kontrola 4 oceňovacích přístupů',
        note: 'Bilanční model (5,75 USD), DCF FCFF (25,80 USD), substanční metoda vč. goodwillu (40,00 USD) i vážený P/S model (59,30 USD) vedly ke shodnému směrovému závěru.',
      },
      {
        step: 'Odhalení skrytých rizik v cashflow',
        note: 'Navzdory vysokému ROE (37,88 %) rozbor výkazů odhalil propad čistého pracovního kapitálu z 3 161 na 748 mil. USD a pokles FCFF vlivem daňového sporu (5 mld. USD).',
      },
      {
        step: 'Právní a časová doložka (2025)',
        note: 'Závěr vyjadřuje pouze akademický výsledek z roku 2025, nepředstavuje investiční doporučení a data mohou být v současnosti již zastaralá.',
      },
    ],
    keyMetricValue: '30–35 USD / akcie',
    keyMetricLabel: 'Odhadovaná vnitřní hodnota (syntéza 4 metod) vs. kurz 70 USD',
    secondaryMetricValue: 'Z-skóre 3,85',
    secondaryMetricLabel: 'Bezpečná zóna (> 2,99) · ROE 37,88 % · pokles ČPK v r. 2024',
    tools: ['DCF (FCFF, WACC 6,6 %)', 'Substanční & P/S model', 'Altman Z-skóre & IN05', 'US GAAP & SWOT'],
    visualType: 'fundamental-coca-cola',
    externalPdfUrl:
      'mailto:jan.knop-kostka@seznam.cz?subject=%C5%BD%C3%A1dost%20o%20zasl%C3%A1n%C3%AD%20studie%20%E2%80%93%20Fundament%C3%A1ln%C3%AD%20anal%C3%BDza%20The%20Coca-Cola%20Company',
    pdfButtonLabel: 'Vyžádat celou studii e-mailem (PDF · 43 stran)',
    pdfPreview: {
      subtitle: 'Fundamentální analýza Coca-Cola Company — Katedra financí VŠB-TUO (2025)',
      authorNote: 'Autoři: Bc. Ondřej Hynek, Bc. Jan Knop-Kostka · Zdroje: Výroční zprávy Coca-Cola (US GAAP 2021–2024), FRED, BLS, Fed.',
      sections: [
        {
          heading: '1. Finanční stabilita, výkonnost a slabší místa z výkazů',
          body: 'Tržby vzrostly z 38,7 mld. USD (2021) na 47,1 mld. USD (2024) při vysoké rentabilitě (ROE 37,88 % v 2024). Altmanovo Z-skóre (3,85–4,33) potvrzuje minimální riziko bankrotu. Analýza však odhalila pokles čistého pracovního kapitálu z 3 161 mil. USD (2023) na 748 mil. USD (2024), růst krátkodobé zadluženosti na 95,74 % a pokles FCFF na 4,74 mld. USD (vliv platby daňového sporu 5 mld. USD).',
        },
        {
          heading: '2. Odhad vnitřní hodnoty (4 metody) a investiční doporučení',
          body: 'Všechny čtyři aplikované modely — bilanční účetní hodnota (5,75 USD), DCF FCFF s WACC 6,6 % a g = 2,0 % (25,8 USD), substanční metoda vč. goodwillu (40,0 USD) i historický model P/S (59,3 USD) — vycházejí pod aktuální tržní cenou 70 USD. Syntézou výsledků byla stanovena vnitřní hodnota na 30–35 USD s akademickým závěrem, že akcie se při kurzu 70 USD jevila nadhodnocená. Důležité upozornění: Nejedná se o finanční poradenství — jde pouze o výsledek studentské práce, která nikoho nenabádá k nakupování či obchodování na finančních trzích; uvedené informace a ocenění navíc mohou být již zastaralé, protože práce pochází z roku 2025.',
        },
      ],
      keyTable: {
        headers: ['Metoda ocenění akcie KO', 'Odhadovaná hodnota', 'Porovnání s trhem (70 USD)', 'Klíčové vstupy modelu'],
        rows: [
          ['Bilanční model (účetní hodnota)', '5,75 USD', 'Silně nadhodnocená', 'Aktiva 92,08 mld. − CK 67,22 mld. USD'],
          ['DCF model (FCFF)', '25,80 USD', 'Silně nadhodnocená', 'WACC 6,6 % · g = 2,0 % · EV 147,1 mld. USD'],
          ['Substanční metoda (vč. goodwillu)', '40,00 USD', 'Nadhodnocená', 'Majetek 34,57 mld. × koeficient goodwillu 5,0'],
          ['Historický model P/S (vážený)', '59,30 USD', 'Mírně nadhodnocená', 'Vážené tržby 44,5 mld. · prům. kurz 56,0 USD'],
        ],
      },
    },
  },
  {
    id: 'econometrics-real-estate',
    category: 'econometrics',
    isPlaceholder: false,
    kicker: 'Semestrální projekt · Applied Quantitative Finance in Python · VŠB-TUO · 11. 12. 2025',
    title: 'Ekonometrická analýza cen nemovitostí v ČR (OLS regrese v Pythonu)',
    summary:
      'Analýza vývoje Indexu cen bytů v ČR (ČSÚ, 2017 Q3 – 2024 Q4, 30 čtvrtletí) metodou OLS v Pythonu (pandas, statsmodels). Po odstranění nestacionarity prvními diferencemi model vysvětluje 89,6 % variability trhu.',
    executiveSummary:
      'Úrokové sazby hypoték (p = 0,000) a inflace CPI (p = 0,001) vysvětlují 89,6 % čtvrtletních změn cen bytů; změny mezd a nezaměstnanosti neměly v tomto období statisticky významný dopad.',
    diagnosticToggleLabel: 'Jak jsem zde využil AI, Python & diagnostiku',
    diagnosticDetails: [
      {
        step: 'Očištění od zdánlivé regrese (ACF)',
        note: 'Všechny řady byly nejprve otestovány pomocí korelogramů ACF a převedeny na první diference (dY, dX1–dX4), aby byla splněna podmínka stacionarity.',
      },
      {
        step: 'Statistická diagnostika reziduí',
        note: 'Ověřeno bez autokorelace reziduí (Durbin-Watson = 1,981), se splněnou normalitou (Jarque-Bera = 1,058, p = 0,589) a bez multikolinearity (Cond. No. = 9,50).',
      },
      {
        step: 'Role AI & vlastní kontrola',
        note: 'AI pomohla zrychlit ladění vizualizačních smyček v matplotlib/seaborn; výběr zpoždění t-0 vs. t-1 v křížové korelaci a ekonomickou interpretaci jsem ověřil ručně.',
      },
    ],
    keyMetricValue: 'R² = 0,896',
    keyMetricLabel: 'Vysvětlená variabilita čtvrtletních změn cen bytů (Adj. R² = 0,888)',
    secondaryMetricValue: 'DW = 1,981',
    secondaryMetricLabel: 'Bez autokorelace · Jarque-Bera p = 0,589 (normalita splněna)',
    tools: ['Python (pandas, statsmodels)', 'matplotlib & seaborn', 'OLS regrese', 'ACF & Diagnostika', 'AI-assisted'],
    visualType: 'econometrics-real-estate',
    externalPdfUrl: `${ASSET_BASE}assets/aistudio/Projekt_v_pythonu_3740aa9e.pdf`,
    pdfButtonLabel: 'Otevřít celou studii (PDF · 34 stran)',
    pdfPreview: {
      subtitle: 'Applied Quantitative Finance in Python — Ekonomická fakulta VŠB-TUO (Bc. Jan Knop-Kostka)',
      authorNote: 'Kompletní 34stránková práce vč. zdrojového kódu Python skriptů a čtvrtletního datasetu ČSÚ/ČNB (2017 Q3 – 2024 Q4).',
      sections: [
        {
          heading: '1. Zpracování dat a ověření stacionarity',
          body: 'Vstupní data (Index cen bytů Y, průměrná mzda X1, sazby hypoték X2, nezaměstnanost X3, inflace CPI X4) vykazovala silný trend a nestacionaritu. Pomocí analýzy autokorelační funkce (ACF) byly všechny řady převedeny do prvních diferencí (dY, dX1–dX4), čímž byla zajištěna stacionarita a odstraněno riziko zdánlivé regrese.',
        },
        {
          heading: '2. Výběr proměnných a odhad OLS modelu',
          body: 'Korelační matice prvních diferencí odhalila silnou pozitivní vazbu cen bytů se změnami hypotečních sazeb (r = 0,9143) a inflace (r = 0,6960). Změny mezd (r = −0,1298) a nezaměstnanosti (r = −0,1106) nebyly statisticky významné (p > 0,05), a proto byly z finálního úsporného modelu vyřazeny. Výsledná rovnice: dŶ = 2,396 + 4,978·dX2 + 0,239·dX4.',
        },
        {
          heading: '3. Ekonomická interpretace výsledků',
          body: 'Kladný koeficient u inflace (0,239) potvrzuje vnímání nemovitostí jako ochrany proti inflaci. Kladný koeficient u úrokových sazeb (4,978) zachycuje specifickou dynamiku inflační krize 2021–2023, kdy ČNB zpřísňovala měnovou politiku souběžně s prudkým růstem cen nemovitostí.',
        },
      ],
      keyTable: {
        headers: ['Proměnná / Metrika', 'Koeficient (coef)', 'Směr. chyba', 't-statistika', 'P > |t|'],
        rows: [
          ['Autonomní růst dY (const)', '2,3961', '0,125', '19,130', '0,000'],
          ['Změna sazby hypoték (dX2)', '4,9784', '0,490', '10,150', '0,000'],
          ['Změna inflace CPI (dX4)', '0,2393', '0,062', '3,879', '0,001'],
        ],
      },
    },
  },
];

export const EXCEL_SUMMARY = {
  title: 'Microsoft Excel',
  level: 'Pokročilý',
  subtitle: 'Hlavní analytický nástroj pro finanční modelování a řízení rizik',
  description:
    'Využívám Excel nejen pro klasický reporting a rozbor výkazů, ale i pro maticovou algebru, kvantitativní simulace rizika a víceleté oceňovací modely.',
};

export const EXCEL_CAPABILITIES: ExcelCapability[] = [
  {
    code: '01',
    title: 'Maticová algebra & statistické výpočty',
    detail:
      'Sestavení 5×5 variančně-kovarianční matice portfolia, centrování časových řad logaritmických výnosů (1 254 pozorování) a výpočet rozptylu i směrodatné odchylky portfolia.',
    toolsLine: 'SOUČIN.MATIC · TRANSPOZICE · PRŮMĚR · logaritmické výnosy',
  },
  {
    code: '02',
    title: 'Simulace rizika (VaR) & dynamické vyhledávání',
    detail:
      'Implementace historické simulace a stochastického bootstrappingu (1 254 iterací výběru s opakováním), kvantilové řezy ztrát a citlivostní analýzy napříč hladinami 90 %–99,5 %.',
    toolsLine: 'XLOOKUP · RANDBETWEEN · PERCENTIL.INC · citlivostní křivky',
  },
  {
    code: '03',
    title: 'Oceňovací modely, výkazy & vizualizace',
    detail:
      'Pětileté DCF (FCFF) projekce včetně diskontování terminální hodnoty a výpočtu WACC, horizontální/vertikální analýza US GAAP výkazů, bonitní modely a diagnostické grafy.',
    toolsLine: 'DCF (FCFF) · Altman Z-skóre & IN05 · histogramy & Q-Q grafy',
  },
];

export const TECH_SKILLS: DomainSkillItem[] = [
  {
    name: 'Python',
    level: 'Pokročilý',
    proficiency: 4,
    maxProficiency: 5,
    detail:
      'Ekonometrické a statistické modely (OLS regrese, ACF testy stacionarity, diagnostika reziduí) v pandas, statsmodels, matplotlib a seaborn.',
  },
  {
    name: 'Programovací jazyk R',
    level: 'Praktická zkušenost',
    proficiency: 3,
    maxProficiency: 5,
    detail:
      'Sběr, čištění a vyhodnocování dat z dotazníků a rozhovorů pro sportovní psychology (půlroční analytický projekt ve Sportana s.r.o.).',
  },
  {
    name: 'Power BI',
    level: 'Začátečník',
    proficiency: 2,
    maxProficiency: 5,
    detail:
      'Základy datového modelování a tvorby přehledných vizuálních výstupů pro finanční a provozní reporting.',
  },
];

export const FINANCE_SKILLS: DomainSkillItem[] = [
  {
    name: 'Fundamentální analýza & Oceňování',
    level: 'Pokročilý',
    proficiency: 4,
    maxProficiency: 5,
    detail:
      'DCF (FCFF), substanční a bilanční modely, P/S násobky, Altmanovo Z-skóre, Index IN05, Kralickův Quick-test a SWOT.',
  },
  {
    name: 'Finanční a rizikové modelování',
    level: 'Pokročilý',
    proficiency: 4,
    maxProficiency: 5,
    detail:
      'VaR (variančně-kovarianční, historická simulace, bootstrapping), Black-Scholes, binomické modely a Vasíčkův model.',
  },
  {
    name: 'Investiční analýza',
    level: 'Pokročilý',
    proficiency: 4,
    maxProficiency: 5,
    detail:
      'Křivky CML/SML, analýza cashflow a výnosu z investice, hodnocení rizikově vážené diverzifikace portfolia.',
  },
  {
    name: 'Podnikové finance & Finanční plány',
    level: 'Pokročilý',
    proficiency: 4,
    maxProficiency: 5,
    detail:
      'Analýza účetních výkazů (US GAAP / CAS) i tvorba komplexních osobních finančních plánů podle rizikového profilu.',
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Angličtina',
    cefr: 'C1',
    levelIndex: 5,
    description:
      'Pokročilá znalost — kompletní vypracování 34stránkové ekonometrické studie v angličtině, práce s výročními zprávami (US GAAP) a daty (FRED, BLS, Yahoo Finance).',
  },
  {
    name: 'Španělština',
    cefr: 'A1',
    levelIndex: 1,
    description: 'Základní znalost.',
  },
  {
    name: 'Ruština',
    cefr: 'A1',
    levelIndex: 1,
    description: 'Základní znalost.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'čvn 2026 – lis 2026',
    role: 'Datový analytik',
    company: 'Sportana s.r.o.',
    detail:
      'Půlroční projekt kvalitativní analýzy sportovců v 5 sportovních klubech. Sběr a vyhodnocování dat z dotazníků a rozhovorů v programovacím jazyce R, příprava strukturovaných podkladů pro sportovní psychology.',
  },
  {
    period: 'srp 2022 – pro 2023',
    role: 'Finanční poradce',
    company: 'OK Klient a.s.',
    detail:
      'Spolupráce s cca 100 klienty při nastavování osobních financí a zajištění klíčových rizik. Příprava 11 kompletních finančních plánů včetně analýzy potřeb a výběru investic i pojištění podle rizikového profilu.',
  },
  {
    period: 'zář 2025 – bře 2026',
    role: 'Moderátor hospodského kvízu',
    company: 'Hospodský Kvíz s.r.o.',
    detail:
      'Moderování v průměru 4 kvízů měsíčně pro 30–40 hráčů, řízení časového harmonogramu a komunikace se zákazníky.',
  },
  {
    period: 'kvě 2016 – dosud',
    role: 'Organizátor sportovních akcí',
    company: '3THX Sportovní Klub',
    detail:
      'Organizace 3 běžeckých akcí ročně pro průměrně 700 účastníků, vedení 6členného pořadatelského týmu a kompletní logistika akcí.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2024 – 2026',
    degree: 'Navazující magisterské studium (Ing.), obor Finance',
    school: 'Vysoká škola báňská – Technická univerzita Ostrava (VŠB-TUO)',
    courses: 'Finanční modelování, Statistika, Python, Finanční trhy, Bankovnictví, Finanční poradenství, Daňová teorie a politika.',
  },
  {
    period: '2021 – 2024',
    degree: 'Bakalářské studium (Bc.), obor Finance',
    school: 'Vysoká škola báňská – Technická univerzita Ostrava (VŠB-TUO)',
    courses: 'Finanční trhy, Bankovnictví, Makroekonomie, Mikroekonomie, Statistika, Účetnictví, Hospodářská politika.',
  },
];

export const AI_PRACTICE = {
  heading: 'AI v mé praxi',
  intro:
    'AI využívám jako akcelerátor při práci s daty, programování a prezentaci výsledků – vždy s důrazem na věcnou kontrolu a finanční logiku.',
  assurance:
    'Kritické ověřování: Ve financích rozhoduje přesnost. Výstupy z AI proto nikdy nepřebírám slepě – metodiku, výpočty i předpoklady modelů vždy ověřuji vlastními znalostmi a diagnostikou dat.',
  steps: [
    {
      code: '01',
      phase: 'Data a finanční zadání',
      title: 'Vymezení problému a příprava dat',
      description:
        'Definování ekonomických hypotéz, sběr dat z ověřených zdrojů (ČSÚ, ČNB, Yahoo Finance, US GAAP výkazy) a kontrola struktury vstupů v Excelu nebo Pythonu.',
    },
    {
      code: '02',
      phase: 'Prototypování skriptů s AI',
      title: 'Zrychlení datové analýzy & automatizace',
      description:
        'AI nástroje mi pomáhají rychleji psát a ladit skripty v Pythonu pro čištění dat, OLS regrese a vizualizace v matplotlib/seaborn, i prototypovat automatizace nebo webové prezentace (včetně tohoto portfolia).',
    },
    {
      code: '03',
      phase: 'Statistická diagnostika a vlastní kontrola',
      title: 'Kritické ověřování předpokladů',
      description:
        'Každý výstup ověřuji diagnostickými testy (stacionarita ACF, Durbin-Watson, Jarque-Bera, Q-Q grafy) a přepočtem vzorců v Excelu či Pythonu.',
    },
    {
      code: '04',
      phase: 'Manažerský výstup',
      title: 'Strukturování a interpretace výstupů',
      description:
        'Pomocí AI dokážu rychleji převést složitější kvantitativní výsledky do srozumitelných manažerských shrnutí, která šetří čas čtenáři.',
    },
  ] satisfies AiPracticeStep[],
};

export const ABOUT_CONTENT = {
  heading: 'Proč finance, data a práce s lidmi',
  paragraphs: [
    'Baví mě propojovat detail s celkovým obrazem a hledat jednoduché cesty tam, kde ostatní vidí složitosti. Jsem spíš typ, který naslouchá, přemýšlí do hloubky a drží slovo. Důležitý je pro mě lidský přístup a férová domluva.',
    'Během studia financí na VŠB-TUO i praxe v OK Klient a.s. a Sportana s.r.o. jsem si ověřil, že nejlepší analytická práce vzniká tam, kde se potkávají tvrdá data s pochopením reálného kontextu. Baví mě stavět modely v Excelu, Pythonu nebo R tak, aby ukazovaly nejen číslo, ale hlavně riziko nebo příležitost pro rozhodnutí. Zkušenost finančního poradce mě naučila mluvit o složitých věcech lidsky a půlroční datový projekt ve Sportaně mě utvrdil v tom, jak klíčová je poctivá práce s daty.',
    'Od roku 2016 pomáhám v 3THX Sportovním Klubu organizovat běžecké závody pro zhruba 700 běžců a vedu šestičlenný tým. Logistika v terénu vás naučí řešit krizové situace s klidnou hlavou mnohem lépe než učebnice.',
  ],
  personalDetailTitle: 'Mimo analýzy a modely',
  personalDetailText:
    'Rád si pokecám s kolegy u dobré kávy a zajímá mě historie. K tomu běhám, hraji volejbal, lyžuji, čtu a sbírám deskové hry, ve kterých jsem u stolu skoro neporazitelný.',
};
