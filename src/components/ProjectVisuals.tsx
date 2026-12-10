import { useState } from 'react';
import { REAL_ESTATE_DATASET } from '../data/portfolioData';

/**
 * 1) REÁLNÝ PROJEKT: Ekonometrická analýza cen nemovitostí v ČR (Python, OLS, 2017 Q3 – 2024 Q4)
 */
type DriverKey = 'x2' | 'x4' | 'x1' | 'x3';

const DRIVER_META: Record<
  DriverKey,
  { label: string; unit: string; color: string; min: number; max: number; rWithDy: string; included: boolean }
> = {
  x1: {
    label: 'Průměrná mzda (X1)',
    unit: 'Kč',
    color: '#bcb18b',
    min: 28000,
    max: 50000,
    rWithDy: 'r = −0,1298 (vyřazeno, p > 0,05)',
    included: false,
  },
  x2: {
    label: 'Úroková sazba hypoték (X2)',
    unit: '%',
    color: '#675a49',
    min: 1.5,
    max: 6.5,
    rWithDy: 'r = +0,9143 (v modelu)',
    included: true,
  },
  x3: {
    label: 'Nezaměstnanost (X3)',
    unit: '%',
    color: '#bcb18b',
    min: 2.0,
    max: 4.0,
    rWithDy: 'r = −0,1106 (vyřazeno, p > 0,05)',
    included: false,
  },
  x4: {
    label: 'Inflace CPI (X4)',
    unit: '%',
    color: '#a18c69',
    min: 0,
    max: 20,
    rWithDy: 'r = +0,6960 (v modelu)',
    included: true,
  },
};

const OLS_TABLE_ROWS = [
  { term: 'Autonomní růst dY (const)', coef: '2,3961', stdErr: '0,125', t: '19,130', p: '0,000', ci: '[2,139 ; 2,654]' },
  { term: 'Změna sazby hypoték (dX2)', coef: '4,9784', stdErr: '0,490', t: '10,150', p: '0,000', ci: '[3,970 ; 5,987]' },
  { term: 'Změna inflace CPI (dX4)', coef: '0,2393', stdErr: '0,062', t: '3,879', p: '0,001', ci: '[0,113 ; 0,366]' },
];

const CORRELATION_ROWS = [
  { varName: 'Index cen bytů (dY)', dy: '1,0000', dx1: '−0,1298', dx2: '0,9143', dx3: '−0,1106', dx4: '0,6960' },
  { varName: 'Změna sazby hypoték (dX2)', dy: '0,9143', dx1: '—', dx2: '1,0000', dx3: '—', dx4: '0,5346' },
  { varName: 'Změna inflace CPI (dX4)', dy: '0,6960', dx1: '—', dx2: '0,5346', dx3: '—', dx4: '1,0000' },
];

export function EconometricsRealEstateVisual() {
  const [viewMode, setViewMode] = useState<'chart' | 'ols' | 'diagnostics'>('chart');
  const [driver, setDriver] = useState<DriverKey>('x2');
  const [selectedIdx, setSelectedIdx] = useState<number>(20);

  const activeDriver = DRIVER_META[driver];
  const activePoint = REAL_ESTATE_DATASET[selectedIdx];

  const padL = 44;
  const padR = 46;
  const padT = 18;
  const padB = 30;
  const plotW = 640 - padL - padR;
  const plotH = 210 - padT - padB;

  const yMin = 115;
  const yMax = 215;

  const xCoord = (i: number) => padL + (i / (REAL_ESTATE_DATASET.length - 1)) * plotW;
  const yPriceCoord = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;
  const yDriverCoord = (val: number) =>
    padT + plotH - ((val - activeDriver.min) / (activeDriver.max - activeDriver.min)) * plotH;

  const pricePath = REAL_ESTATE_DATASET.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xCoord(i).toFixed(1)} ${yPriceCoord(d.y).toFixed(1)}`
  ).join(' ');

  const driverPath = REAL_ESTATE_DATASET.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xCoord(i).toFixed(1)} ${yDriverCoord(d[driver]).toFixed(1)}`
  ).join(' ');

  const formatDriverVal = (val: number) => {
    if (driver === 'x1') return `${val.toLocaleString('cs-CZ')} Kč`;
    return `${val.toFixed(1).replace('.', ',')} %`;
  };

  return (
    <div className="rounded-xl bg-surface-soft p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line">
        <div>
          <span className="text-xs font-semibold text-ink-800">
            Reálná data z projektu (ČSÚ & ČNB · 2017 Q3 – 2024 Q4, N = 30)
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-sand-300/35 p-0.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'chart'}
            onClick={() => setViewMode('chart')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'chart'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Časové řady (graf)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'ols'}
            onClick={() => setViewMode('ols')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'ols'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Výsledky OLS & Korelace
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'diagnostics'}
            onClick={() => setViewMode('diagnostics')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'diagnostics'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Diagnostika reziduí
          </button>
        </div>
      </div>

      {viewMode === 'chart' && (
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {(['x1', 'x2', 'x3', 'x4'] as DriverKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDriver(key)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    driver === key
                      ? 'bg-ink-800 text-white'
                      : 'bg-white text-umber-600 hover:text-ink-950'
                  }`}
                >
                  {DRIVER_META[key].label}
                </button>
              ))}
            </div>

            <span className="font-mono text-xs text-ink-800 tabular-nums">
              <strong>{activePoint.period}</strong> · Index bytů:{' '}
              <strong className="text-ink-950">{activePoint.y.toFixed(1).replace('.', ',')}</strong> ·{' '}
              {DRIVER_META[driver].label.split(' ')[0]}:{' '}
              <strong className="text-ink-800">{formatDriverVal(activePoint[driver])}</strong>
            </span>
          </div>

          <div className="rounded-lg bg-white p-2 sm:p-3">
            <svg
              viewBox="0 0 640 210"
              className="w-full h-auto"
              role="img"
              aria-label="Čtvrtletní vývoj Indexu cen bytů v ČR a vybraného makroekonomického ukazatele 2017–2024"
            >
              {[120, 150, 180, 210].map((val) => (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={yPriceCoord(val)}
                    x2={640 - padR}
                    y2={yPriceCoord(val)}
                    stroke="#dfd9cb"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padL - 6}
                    y={yPriceCoord(val) + 3}
                    textAnchor="end"
                    fontSize="9"
                    fill="#675a49"
                    fontFamily="JetBrains Mono"
                  >
                    {val}
                  </text>
                </g>
              ))}

              {[0, 0.5, 1].map((frac) => {
                const v = activeDriver.min + frac * (activeDriver.max - activeDriver.min);
                const label =
                  driver === 'x1'
                    ? `${Math.round(v / 1000)} tis.`
                    : `${v.toFixed(1).replace('.', ',')}%`;
                return (
                  <text
                    key={frac}
                    x={640 - padR + 6}
                    y={yDriverCoord(v) + 3}
                    textAnchor="start"
                    fontSize="9"
                    fill="#675a49"
                    fontFamily="JetBrains Mono"
                  >
                    {label}
                  </text>
                );
              })}

              {[0, 6, 12, 18, 24, 29].map((idx) => (
                <text
                  key={idx}
                  x={xCoord(idx)}
                  y={202}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#675a49"
                  fontFamily="JetBrains Mono"
                >
                  {REAL_ESTATE_DATASET[idx].period}
                </text>
              ))}

              <line
                x1={xCoord(selectedIdx)}
                y1={padT}
                x2={xCoord(selectedIdx)}
                y2={padT + plotH}
                stroke="#a18c69"
                strokeWidth="1"
              />

              <path d={pricePath} fill="none" stroke="#16090b" strokeWidth="2.2" />

              <path
                d={driverPath}
                fill="none"
                stroke={activeDriver.color}
                strokeWidth="2"
                strokeDasharray={activeDriver.included ? undefined : '4 3'}
              />

              {REAL_ESTATE_DATASET.map((d, i) => {
                const isSel = i === selectedIdx;
                return (
                  <g
                    key={d.period}
                    onMouseEnter={() => setSelectedIdx(i)}
                    onClick={() => setSelectedIdx(i)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={xCoord(i) - 8}
                      y={padT}
                      width={16}
                      height={plotH}
                      fill="transparent"
                    />
                    <circle
                      cx={xCoord(i)}
                      cy={yPriceCoord(d.y)}
                      r={isSel ? 4.5 : 2}
                      fill="#16090b"
                      stroke="#ffffff"
                      strokeWidth={isSel ? 1.5 : 0}
                    />
                    <circle
                      cx={xCoord(i)}
                      cy={yDriverCoord(d[driver])}
                      r={isSel ? 4.5 : 2}
                      fill={activeDriver.color}
                      stroke="#ffffff"
                      strokeWidth={isSel ? 1.5 : 0}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-[11px] text-umber-600">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-ink-950 inline-block" aria-hidden="true" />
                  Index cen bytů (Y, levá osa, 2015=100)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-0.5 w-4 inline-block"
                    style={{ backgroundColor: activeDriver.color }}
                    aria-hidden="true"
                  />
                  {activeDriver.label} (pravá osa · {activeDriver.rWithDy})
                </span>
              </div>
              <span className="text-umber-600">Najetím nebo kliknutím vyberte čtvrtletí</span>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'ols' && (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink-800">
                OLS regrese (statsmodels): dY = 2,396 + 4,978·dX2 + 0,239·dX4
              </span>
              <span className="font-mono text-ink-800 font-medium tabular-nums">
                N = 29 diferencí
              </span>
            </div>
            <table className="w-full border-collapse text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-line text-[11px] text-umber-600">
                  <th className="py-1.5 pr-3 font-medium">Proměnná</th>
                  <th className="py-1.5 px-2 font-mono font-medium text-right">coef</th>
                  <th className="py-1.5 px-2 font-mono font-medium text-right">std err</th>
                  <th className="py-1.5 px-2 font-mono font-medium text-right">t</th>
                  <th className="py-1.5 pl-2 font-mono font-medium text-right">P&gt;|t|</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {OLS_TABLE_ROWS.map((row) => (
                  <tr key={row.term}>
                    <td className="py-2 pr-3 font-medium text-ink-800">{row.term}</td>
                    <td className="py-2 px-2 font-mono text-ink-800 font-semibold text-right">{row.coef}</td>
                    <td className="py-2 px-2 font-mono text-umber-600 text-right">{row.stdErr}</td>
                    <td className="py-2 px-2 font-mono text-ink-800 text-right">{row.t}</td>
                    <td className="py-2 pl-2 font-mono text-ink-950 font-medium text-right">{row.p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-2 font-mono text-[11px] text-umber-600 tabular-nums">
              <span>R²: <strong className="text-ink-950">0,896</strong></span>
              <span>Adj. R²: <strong className="text-ink-950">0,888</strong></span>
              <span>F-stat: <strong className="text-ink-950">112,1</strong></span>
              <span>DW: <strong className="text-ink-950">1,981</strong></span>
              <span>JB p: <strong className="text-ink-950">0,589</strong></span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto">
            <div className="mb-2 text-xs font-semibold text-ink-800">
              Korelační matice prvních diferencí (α = 0,05)
            </div>
            <table className="w-full border-collapse text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-line text-[11px] text-umber-600">
                  <th className="py-1.5 pr-2 font-medium">Proměnná</th>
                  <th className="py-1.5 px-1.5 font-mono text-right">dY</th>
                  <th className="py-1.5 px-1.5 font-mono text-right">dX2</th>
                  <th className="py-1.5 pl-1.5 font-mono text-right">dX4</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {CORRELATION_ROWS.map((row) => (
                  <tr key={row.varName}>
                    <td className="py-2 pr-2 font-medium text-ink-800">{row.varName}</td>
                    <td className="py-2 px-1.5 font-mono text-ink-800 font-semibold text-right">{row.dy}</td>
                    <td className="py-2 px-1.5 font-mono text-ink-800 text-right">{row.dx2}</td>
                    <td className="py-2 pl-1.5 font-mono text-ink-800 text-right">{row.dx4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2.5 border-t border-line pt-2 text-[11px] leading-relaxed text-umber-600">
              Mzdy (dX1: r = −0,1298) a nezaměstnanost (dX3: r = −0,1106) neměly statisticky významný vliv na krátkodobé změny cen bytů.
            </p>
          </div>
        </div>
      )}

      {viewMode === 'diagnostics' && (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-ink-800">
                Diagnostika reziduí & kvality modelu (Tab. 5.3 práce · statsmodels)
              </span>
              <span className="font-mono text-[11px] text-ink-800 font-medium tabular-nums">
                Df Model = 2 · Df Residuals = 26
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono tabular-nums">
              <div className="rounded-lg bg-surface-soft p-2.5">
                <div className="text-[11px] font-sans text-umber-600">Durbin-Watson</div>
                <div className="mt-0.5 text-sm font-bold text-ink-950">1,981</div>
                <div className="text-[10px] font-sans text-umber-600">Bez autokorelace</div>
              </div>
              <div className="rounded-lg bg-surface-soft p-2.5">
                <div className="text-[11px] font-sans text-umber-600">Jarque-Bera</div>
                <div className="mt-0.5 text-sm font-bold text-ink-950">1,058</div>
                <div className="text-[10px] font-sans text-umber-600">p = 0,589 (normalita)</div>
              </div>
              <div className="rounded-lg bg-surface-soft p-2.5">
                <div className="text-[11px] font-sans text-umber-600">Omnibus test</div>
                <div className="mt-0.5 text-sm font-bold text-ink-950">1,360</div>
                <div className="text-[10px] font-sans text-umber-600">p = 0,507 (normalita)</div>
              </div>
              <div className="rounded-lg bg-surface-soft p-2.5">
                <div className="text-[11px] font-sans text-umber-600">Cond. No.</div>
                <div className="mt-0.5 text-sm font-bold text-ink-950">9,50</div>
                <div className="text-[10px] font-sans text-umber-600">Bez multikolinearity</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 border-t border-line pt-2.5 text-xs font-mono tabular-nums sm:grid-cols-3">
              <div className="flex justify-between gap-2">
                <span className="font-sans text-umber-600">F-statistika:</span>
                <strong className="text-ink-950">112,1 (p = 1,64e-13)</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-sans text-umber-600">Šikmost / Špičatost:</span>
                <strong className="text-ink-950">−0,455 / 2,786</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-sans text-umber-600">AIC / BIC / Log-Lik:</span>
                <strong className="text-ink-950">57,44 / 61,54 / −25,72</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-white p-3 sm:p-4 flex flex-col justify-between overflow-x-auto">
            <div>
              <div className="mb-2 text-xs font-semibold text-ink-800">
                Křížová korelace zpoždění (Tab. 5.2 práce)
              </div>
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-line text-[11px] text-umber-600">
                    <th className="py-1.5 pr-2 font-medium">Zpoždění vůči dY</th>
                    <th className="py-1.5 px-2 font-mono text-right">Hypotéky (dX2)</th>
                    <th className="py-1.5 pl-2 font-mono text-right">Inflace CPI (dX4)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60 font-mono">
                  <tr>
                    <td className="py-2 pr-2 font-sans font-medium text-ink-800">Okamžité (t − 0)</td>
                    <td className="py-2 px-2 text-right font-semibold text-ink-800">0,9143</td>
                    <td className="py-2 pl-2 text-right font-semibold text-ink-950">0,6960</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 font-sans font-medium text-ink-800">1 čtvrtletí (t − 1)</td>
                    <td className="py-2 px-2 text-right text-umber-600">0,7483</td>
                    <td className="py-2 pl-2 text-right text-umber-600">0,6970</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-2.5 border-t border-line pt-2 text-[11px] leading-relaxed text-umber-600">
              Vazba sazeb hypoték je nejsilnější okamžitě v témže čtvrtletí (0,9143 vs. 0,7483), inflace je vyrovnaná — obě proměnné byly proto ponechány v čase <span className="font-mono text-ink-800">t−0</span>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 2) REÁLNÝ PROJEKT: Fundamentální analýza The Coca-Cola Company (VŠB-TUO, 2025)
 */
const KO_VALUATION_MODELS = [
  { method: 'Bilanční model (účetní hodnota)', value: 5.75, note: 'Aktiva 92,08 mld. − CK 67,22 mld. USD / 4,32 mld. akcií' },
  { method: 'DCF model (FCFF, WACC 6,6 %, g = 2,0 %)', value: 25.8, note: 'EV 147,1 mld. USD − čistý dluh 35,5 mld. USD' },
  { method: 'Syntéza vnitřní hodnoty (závěr práce)', value: 32.5, displayRange: '30–35', note: 'Kombinace všech 4 oceňovacích přístupů' },
  { method: 'Substanční metoda (vč. goodwillu 5,0×)', value: 40.0, note: 'Substanční majetek 34,57 mld. USD × koef. 5,0' },
  { method: 'Historický model P/S (vážený)', value: 59.3, note: 'Vážené tržby 44,5 mld. USD · prům. kurz 56,0 USD' },
  { method: 'Aktuální tržní cena akcie KO (NYSE)', value: 70.0, isMarket: true, note: 'Referenční tržní kurz v době analýzy (duben 2025)' },
];

const KO_FINANCIAL_ROWS = [
  { metric: 'Celkové tržby (mil. USD)', y21: '38 655', y22: '43 004', y23: '45 754', y24: '47 061' },
  { metric: 'Čistý zisk EAT (mil. USD)', y21: '9 804', y22: '9 571', y23: '10 703', y24: '10 649' },
  { metric: 'Volné cash flow FCFF (mil. USD)', y21: '11 258', y22: '9 534', y23: '9 747', y24: '4 741' },
  { metric: 'Rentabilita vl. kapitálu (ROE)', y21: '41,46 %', y22: '42,24 %', y23: '41,16 %', y24: '37,88 %' },
  { metric: 'Celková likvidita (aktiva / kr. záv.)', y21: '1,13', y22: '1,15', y23: '1,13', y24: '1,03' },
  { metric: 'Čistý pracovní kapitál (mil. USD)', y21: '2 595', y22: '2 867', y23: '3 161', y24: '748' },
  { metric: 'Altmanovo Z-skóre (> 2,99 bezpečné)', y21: '3,99', y22: '4,33', y23: '4,00', y24: '3,85' },
  { metric: 'Index IN05 (0,9–1,9 šedá zóna)', y21: '1,37', y22: '1,42', y23: '1,41', y24: '1,34' },
];

const KO_SWOT = [
  {
    title: 'Silné stránky',
    items: [
      'Globální značka č. 8 na světě (~58 mld. USD), 500+ značek a distribuce ve >200 zemích (1,9 mld. porcí denně).',
      'Vysoká rentabilita (ROE ~38–42 %) a stabilní, dlouhodobě rostoucí dividenda (8,4 mld. USD v roce 2024).',
    ],
  },
  {
    title: 'Slabé stránky',
    items: [
      'Silná závislost na tradičních slazených nápojích (užší produktový záběr než PepsiCo se segmentem snacků).',
      'Pokles likvidity a ČPK v roce 2024 (z 3 161 na 748 mil. USD), nárůst krátkodobé zadluženosti na 95,74 % a ekologická zátěž plastů.',
    ],
  },
  {
    title: 'Příležitosti',
    items: [
      'Růst poptávky po nápojích bez cukru a funkčních nápojích („zero“ varianty tvoří již ~28 % prodejů).',
      'Expanze na rozvíjejících se trzích (Afrika, Blízký východ) a strategické akvizice (např. Costa Coffee).',
    ],
  },
  {
    title: 'Hrozby',
    items: [
      'Zavádění daní z cukru a přísnější zdravotní regulace v klíčových ekonomikách.',
      'Intenzivní konkurence (PepsiCo, Red Bull, Nestlé) a riziko nedostatku vodních zdrojů či celních válek.',
    ],
  },
];

export function FundamentalCocaColaVisual() {
  const [tab, setTab] = useState<'valuation' | 'financials' | 'swot'>('valuation');

  return (
    <div className="rounded-xl bg-surface-soft p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line">
        <span className="text-xs font-semibold text-ink-800">
          Reálná data z analýzy Coca-Cola Company (US GAAP 2021–2024 · FRED & BLS)
        </span>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-sand-300/35 p-0.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'valuation'}
            onClick={() => setTab('valuation')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'valuation'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Vnitřní hodnota (4 modely)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'financials'}
            onClick={() => setTab('financials')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'financials'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Výkazy & Predikční modely
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'swot'}
            onClick={() => setTab('swot')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'swot'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            SWOT & Závěr pro investory
          </button>
        </div>
      </div>

      {tab === 'valuation' && (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-lg bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-ink-800">
                Porovnání odhadů vnitřní hodnoty akcie KO vůči tržní ceně (USD / akcie)
              </span>
              <span className="font-mono text-umber-600 tabular-nums">
                Závěr: <strong className="text-ink-950">Nadhodnocená</strong> (trh 70 USD vs. 30–35 USD)
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              {KO_VALUATION_MODELS.map((item) => {
                const widthPct = Math.round((item.value / 75) * 100);
                const displayVal = item.displayRange
                  ? `${item.displayRange} USD`
                  : `${item.value.toFixed(2).replace('.', ',')} USD`;
                return (
                  <div key={item.method} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className={item.isMarket ? 'font-semibold text-ink-950' : 'text-ink-800'}>
                        {item.method}
                      </span>
                      <span
                        className={`font-mono font-semibold tabular-nums shrink-0 ${
                          item.isMarket ? 'text-ink-950' : 'text-ink-800'
                        }`}
                      >
                        {displayVal}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-sm bg-sand-300/35 overflow-hidden">
                      <div
                        className={`h-full rounded-sm ${
                          item.isMarket
                            ? 'bg-ink-950'
                            : item.displayRange
                              ? 'bg-umber-600'
                              : 'bg-brass-500'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-umber-600">{item.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg bg-white p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-ink-800">
                DCF projekce FCFF (2025–2029)
              </div>
              <p className="mt-0.5 text-[11px] text-umber-600">
                Diskontováno sazbou WACC = 6,6 % (Re = 6,95 %, Rd = 4,45 %, g = 2,0 %)
              </p>

              <table className="mt-3 w-full border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-line text-[11px] text-umber-600">
                    <th className="py-1 text-left font-medium">Rok</th>
                    <th className="py-1 text-right font-mono font-medium">FCFF</th>
                    <th className="py-1 text-right font-mono font-medium">Disk. FCFF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60 font-mono">
                  {[
                    { yr: '2025', fcff: '6,35', dfcff: '5,96' },
                    { yr: '2026', fcff: '6,67', dfcff: '5,87' },
                    { yr: '2027', fcff: '7,01', dfcff: '5,80' },
                    { yr: '2028', fcff: '7,36', dfcff: '5,70' },
                    { yr: '2029', fcff: '7,73', dfcff: '5,61' },
                  ].map((r) => (
                    <tr key={r.yr}>
                      <td className="py-1.5 text-ink-800">{r.yr}</td>
                      <td className="py-1.5 text-right text-umber-600">{r.fcff} mld.</td>
                      <td className="py-1.5 text-right font-semibold text-ink-950">{r.dfcff} mld.</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-umber-600 space-y-0.5 font-mono tabular-nums">
              <div className="flex justify-between">
                <span>Disk. terminální hodnota:</span>
                <strong className="text-ink-950">118,1 mld. USD</strong>
              </div>
              <div className="flex justify-between">
                <span>Čistý dluh odečtený od EV:</span>
                <strong className="text-ink-950">35,5 mld. USD</strong>
              </div>
            </div>
          </div>

          <p className="lg:col-span-12 text-[11px] leading-relaxed text-umber-600 px-1">
            Upozornění: Nejedná se o finanční poradenství — jde pouze o akademický výsledek studentské práce, který nikoho nenabádá k nakupování či obchodování na finančních trzích. Uvedené závěry mohou být již zastaralé, protože práce pochází z roku 2025.
          </p>
        </div>
      )}

      {tab === 'financials' && (
        <div className="mt-3 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-ink-800">
              Vybrané ukazatele výkonnosti, likvidity a predikčních modelů (2021–2024)
            </span>
            <span className="text-[11px] text-umber-600">
              Zdroj: Výroční zprávy Coca-Cola (US GAAP) & vlastní výpočty
            </span>
          </div>
          <table className="w-full border-collapse text-left text-xs tabular-nums">
            <thead>
              <tr className="border-b border-line text-umber-600">
                <th className="py-2 pr-4 font-medium">Ukazatel / Model</th>
                <th className="py-2 px-3 font-mono font-medium text-right">2021</th>
                <th className="py-2 px-3 font-mono font-medium text-right">2022</th>
                <th className="py-2 px-3 font-mono font-medium text-right">2023</th>
                <th className="py-2 pl-3 font-mono font-semibold text-ink-950 text-right">2024</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {KO_FINANCIAL_ROWS.map((row) => (
                <tr key={row.metric}>
                  <td className="py-2 pr-4 font-medium text-ink-800">{row.metric}</td>
                  <td className="py-2 px-3 font-mono text-umber-600 text-right">{row.y21}</td>
                  <td className="py-2 px-3 font-mono text-umber-600 text-right">{row.y22}</td>
                  <td className="py-2 px-3 font-mono text-ink-800 text-right">{row.y23}</td>
                  <td className="py-2 pl-3 font-mono font-semibold text-ink-950 text-right">{row.y24}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2.5 border-t border-line pt-2 text-[11px] leading-relaxed text-umber-600">
            Poznámka z analýzy: Navzdory stabilnímu růstu tržeb a bezpečnému Z-skóre (3,85) upozornila bilanční analýza na pokles provozního cash flow (6,8 mld. USD vlivem platby daňového sporu 5 mld. USD) a propad čistého pracovního kapitálu v roce 2024.
          </p>
        </div>
      )}

      {tab === 'swot' && (
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {KO_SWOT.map((quadrant) => (
              <div key={quadrant.title} className="rounded-lg bg-white p-3.5">
                <h4 className="text-xs font-semibold text-ink-950">{quadrant.title}</h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-800 list-disc pl-4">
                  {quadrant.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white p-3.5 text-xs leading-relaxed text-ink-800 space-y-2">
            <p>
              <strong className="text-ink-950">Investiční doporučení práce:</strong> Ačkoli je The Coca-Cola Company finančně stabilní a dlouhodobě zisková defenzivní firma, při aktuálním kurzu 70 USD se všechny čtyři oceňovací modely (5,75–59,3 USD; souhrnný odhad 30–35 USD) nacházejí výrazně níže. Akcie je dle analýzy nadhodnocená (závěr práce zněl spíše prodat / nenakupovat).
            </p>
            <p className="border-t border-line pt-2 text-[11px] text-umber-600">
              <strong className="text-ink-800">Důležité upozornění:</strong> Nejedná se o finanční poradenství — jde pouze o akademický výsledek studentské práce a v žádném případě nikoho nenabádá k nakupování či obchodování na finančních trzích. Uvedené informace a ocenění navíc mohou být již zastaralé, protože práce pochází z roku 2025.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 3) REÁLNÝ PROJEKT: Diplomová práce — Kvantifikace tržního rizika portfolia akcií pomocí metody VaR (VŠB-TUO, 2026)
 */
const VAR_STOCKS = [
  {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    weight: '20 % ($20 000)',
    mean: '0,064 %',
    stdDev: '1,800 %',
    variance: '0,000324',
    note: 'Technologický lídr; silná shoda ve středu rozdělení, mírná leptokurtóza v krajích Q-Q grafu.',
  },
  {
    ticker: 'BKNG',
    name: 'Booking Holdings Inc.',
    weight: '20 % ($20 000)',
    mean: '0,096 %',
    stdDev: '2,080 %',
    variance: '0,000432',
    note: 'Nejvyšší průměrný denní výnos v portfoliu; zvýšená citlivost na sektor cestovního ruchu.',
  },
  {
    ticker: 'NFLX',
    name: 'Netflix, Inc.',
    weight: '20 % ($20 000)',
    mean: '0,072 %',
    stdDev: '2,833 %',
    variance: '0,000802',
    note: 'Nejrizikovější složka portfolia; výrazné tlusté chvosty (extrémní denní poklesy −24,6 % a −43,3 %).',
  },
  {
    ticker: 'PEP',
    name: 'PepsiCo, Inc.',
    weight: '20 % ($20 000)',
    mean: '0,002 %',
    stdDev: '1,117 %',
    variance: '0,000125',
    note: 'Defenzivní stabilizátor portfolia s nejnižší volatilitou a nejvyšší shodou s normálním rozdělením.',
  },
  {
    ticker: 'TMO',
    name: 'Thermo Fisher Scientific',
    weight: '20 % ($20 000)',
    mean: '0,005 %',
    stdDev: '1,690 %',
    variance: '0,000285',
    note: 'Střední volatilita na pomezí zdravotnictví a průmyslu; zřetelné odchylky v extrémech Q-Q grafu.',
  },
];

const COVARIANCE_MATRIX = [
  { label: 'Apple', values: ['0,000324', '0,000141', '0,000206', '0,000062', '0,000124'] },
  { label: 'Booking', values: ['0,000141', '0,000432', '0,000166', '0,000038', '0,000074'] },
  { label: 'Netflix', values: ['0,000206', '0,000166', '0,000802', '0,000028', '0,000113'] },
  { label: 'PepsiCo', values: ['0,000062', '0,000038', '0,000028', '0,000125', '0,000059'] },
  { label: 'TMO', values: ['0,000124', '0,000074', '0,000113', '0,000059', '0,000285'] },
];

const VAR_METHODS_COMPARISON = [
  {
    id: 'parametric',
    name: 'Variančně-kovarianční metoda (parametrická)',
    var95: 2031,
    var995: 3207,
    tag95: 'Nejvyšší na 95 % (konzervativní pro rezervy)',
    tag995: 'Podhodnocuje extrémní šoky (předpoklad normality)',
  },
  {
    id: 'historical',
    name: 'Historická simulace (neparametrická)',
    var95: 1889,
    var995: 4257,
    tag95: 'Nejnižší na 95 % (odráží empirický medián)',
    tag995: 'Absorbuje reálné propady 2020 a 2022 (+32,7 % vs. param.)',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrapping (1 254 iterací resamplingu)',
    var95: 1943,
    var995: 4833,
    tag95: 'Nejvyváženější středový odhad na 95 %',
    tag995: 'Nejvyšší odhad díky kumulaci šoků (+50,7 % vs. param.)',
  },
];

export function VarThesisVisual() {
  const [tab, setTab] = useState<'comparison' | 'portfolio'>('comparison');
  const [confidenceView, setConfidenceView] = useState<'95' | '995' | 'both'>('both');

  return (
    <div className="rounded-xl bg-surface-soft p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line">
        <span className="text-xs font-semibold text-ink-800">
          Reálná data z diplomové práce (Yahoo Finance · 09/2020–09/2025 · 1 255 dní · $100 000 USD)
        </span>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-sand-300/35 p-0.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'comparison'}
            onClick={() => setTab('comparison')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'comparison'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Srovnání VaR (95 % vs. 99,5 %)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'portfolio'}
            onClick={() => setTab('portfolio')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'portfolio'
                ? 'bg-white text-ink-950 shadow-xs'
                : 'text-umber-600 hover:text-ink-950'
            }`}
          >
            Portfolio & Kovarianční matice (5×5)
          </button>
        </div>
      </div>

      {tab === 'comparison' ? (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-lg bg-white p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink-800">
                1denní Value at Risk portfolia ($100 000 USD)
              </span>

              <div className="flex items-center gap-1 rounded-md bg-surface-soft p-0.5">
                {[
                  { id: 'both', label: 'Obě hladiny' },
                  { id: '95', label: '95 % VaR' },
                  { id: '995', label: '99,5 % VaR' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfidenceView(opt.id as '95' | '995' | 'both')}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      confidenceView === opt.id
                        ? 'bg-white text-ink-950 shadow-xs'
                        : 'text-umber-600 hover:text-ink-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-1">
              {VAR_METHODS_COMPARISON.map((m) => {
                const pct95 = Math.round((m.var95 / 5000) * 100);
                const pct995 = Math.round((m.var995 / 5000) * 100);
                return (
                  <div key={m.id} className="space-y-1.5 border-b border-line pb-3 last:border-b-0 last:pb-0">
                    <div className="text-xs font-semibold text-ink-950">{m.name}</div>

                    {(confidenceView === '95' || confidenceView === 'both') && (
                      <div className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2 text-[11px]">
                          <span className="text-umber-600">95 % VaR · {m.tag95}</span>
                          <span className="font-mono font-semibold text-ink-800 tabular-nums shrink-0">
                            ${m.var95.toLocaleString('cs-CZ')} ({((m.var95 / 100000) * 100).toFixed(2).replace('.', ',')} %)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-sm bg-sand-300/35 overflow-hidden">
                          <div className="h-full rounded-sm bg-umber-600" style={{ width: `${pct95}%` }} />
                        </div>
                      </div>
                    )}

                    {(confidenceView === '995' || confidenceView === 'both') && (
                      <div className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2 text-[11px]">
                          <span className="text-umber-600">99,5 % VaR · {m.tag995}</span>
                          <span className="font-mono font-semibold text-ink-950 tabular-nums shrink-0">
                            ${m.var995.toLocaleString('cs-CZ')} ({((m.var995 / 100000) * 100).toFixed(2).replace('.', ',')} %)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-sm bg-sand-300/35 overflow-hidden">
                          <div className="h-full rounded-sm bg-ink-950" style={{ width: `${pct995}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-white p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-ink-800">
                Citlivostní analýza a závěry pro risk management
              </div>

              <div className="grid grid-cols-2 gap-2.5 rounded-lg bg-surface-soft p-3 font-mono tabular-nums">
                <div>
                  <div className="text-[11px] text-umber-600">Rozpětí na 95 % VaR</div>
                  <div className="text-base font-bold text-ink-800">$142</div>
                  <div className="text-[11px] text-umber-600">$1 889 až $2 031</div>
                </div>
                <div>
                  <div className="text-[11px] text-umber-600">Rozpětí na 99,5 % VaR</div>
                  <div className="text-base font-bold text-ink-950">$1 626</div>
                  <div className="text-[11px] text-umber-600">$3 207 až $4 833</div>
                </div>
              </div>

              <ul className="space-y-1.5 text-xs leading-relaxed text-umber-600 list-disc pl-4">
                <li>
                  <strong className="text-ink-950">Konvergence & zlom:</strong> Do 97 % vykazují všechny tři modely vysokou shodu; nad hranicí <strong className="text-ink-950">98 %</strong> se neparametrické křivky prudce odklánějí vlivem <strong className="text-ink-950">tlustých chvostů</strong>.
                </li>
                <li>
                  <strong className="text-ink-950">Volba modelu podle cíle:</strong> Parametrický VaR ($2 031) je na 95 % nejkonzervativnější pro kapitálové rezervy, bootstrapping ($1 943) nejvyváženější; v extrémech však parametrický model riziko silně podhodnocuje.
                </li>
                <li>
                  <strong className="text-ink-950">Zajištění portfolia:</strong> Prodejní (put) opce nebo indexové futures, VaR stop-loss limity a širší sektorová diverzifikace mimo technologie.
                </li>
              </ul>
            </div>

            <div className="border-t border-line pt-2 text-[11px] text-umber-600">
              Implementováno v Microsoft Excel (SOUČIN.MATIC, TRANSPOZICE, PERCENTIL.INC, RANDBETWEEN, XLOOKUP).
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-ink-800">
                Statistiky 5 rovnoměrně vážených titulů (1 254 denních log. výnosů)
              </span>
              <span className="font-mono text-[11px] text-ink-800 font-medium tabular-nums">
                5 × $20 000 = $100 000
              </span>
            </div>
            <table className="w-full border-collapse text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-line text-[11px] text-umber-600">
                  <th className="py-1.5 pr-2 font-medium">Titul (váha 20 %)</th>
                  <th className="py-1.5 px-2 font-mono font-medium text-right">Prům. výnos</th>
                  <th className="py-1.5 px-2 font-mono font-medium text-right">Směr. odch.</th>
                  <th className="py-1.5 pl-2 font-mono font-medium text-right">Rozptyl</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {VAR_STOCKS.map((stock) => (
                  <tr key={stock.ticker}>
                    <td className="py-2 pr-2">
                      <div className="font-medium text-ink-950">
                        {stock.name} <span className="font-mono text-[11px] text-umber-600">({stock.ticker})</span>
                      </div>
                      <div className="text-[11px] text-umber-600 leading-snug">{stock.note}</div>
                    </td>
                    <td className="py-2 px-2 font-mono text-ink-800 text-right align-top">{stock.mean}</td>
                    <td className="py-2 px-2 font-mono font-semibold text-ink-950 text-right align-top">
                      {stock.stdDev}
                    </td>
                    <td className="py-2 pl-2 font-mono text-ink-800 text-right align-top">{stock.variance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-white p-3 sm:p-4 overflow-x-auto flex flex-col justify-between">
            <div>
              <div className="mb-2 text-xs font-semibold text-ink-800">
                Kovarianční matice Σ (5×5, Tab. 4.1 práce)
              </div>
              <table className="w-full border-collapse text-right font-mono text-[11px] tabular-nums">
                <thead>
                  <tr className="border-b border-line text-umber-600">
                    <th className="py-1.5 pr-2 text-left font-sans font-medium">Titul</th>
                    {COVARIANCE_MATRIX.map((col) => (
                      <th key={col.label} className="py-1.5 px-1 font-medium">
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {COVARIANCE_MATRIX.map((row, rIdx) => (
                    <tr key={row.label}>
                      <td className="py-2 pr-2 text-left font-sans font-medium text-ink-800">{row.label}</td>
                      {row.values.map((val, cIdx) => (
                        <td
                          key={`${row.label}-${cIdx}`}
                          className={`py-2 px-1 ${
                            rIdx === cIdx
                              ? 'bg-sand-300/25 font-semibold text-ink-950'
                              : 'text-umber-600'
                          }`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 border-t border-line pt-2 text-[11px] leading-relaxed text-umber-600">
              Všechny kovariance mimo diagonálu jsou kladné. Nejsilnější společná dynamika je mezi{' '}
              <strong className="text-ink-950">Apple a Netflix (0,000206)</strong>, nejnižší mezi{' '}
              <strong className="text-ink-950">Netflix a PepsiCo (0,000028)</strong>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

