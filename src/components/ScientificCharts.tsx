import React, { useMemo, useState } from 'react';
import {
  QUANTILE_5_CURVE,
  ZirconPoint,
  generateRepresentativeDataset,
} from '../data/presentationData';

interface ScatterProps {
  compact?: boolean;
  darkTheme?: boolean;
}

export const OxygenAgeScatterChart: React.FC<ScatterProps> = ({
  compact = false,
  darkTheme = true,
}) => {
  const points = useMemo(() => generateRepresentativeDataset(), []);
  const [showQuantile, setShowQuantile] = useState(true);
  const [filterSample, setFilterSample] = useState<'all' | '21JH-A01' | '21JH-B01'>('all');
  const [hovered, setHovered] = useState<ZirconPoint | null>(null);

  const visiblePoints = useMemo(
    () => (filterSample === 'all' ? points : points.filter((p) => p.sample === filterSample)),
    [points, filterSample]
  );

  // SVG coordinate space
  const width = 680;
  const height = compact ? 310 : 380;
  const pad = { top: 24, right: 24, bottom: 44, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  // X: Age from 4.4 Ga (left) to 1.8 Ga (right) — standard geological convention (oldest on left)
  const xMin = 4.4;
  const xMax = 1.8;
  const toX = (age: number) => pad.left + ((xMin - age) / (xMin - xMax)) * plotW;

  // Y: d18O from -1 to +10 permil
  const yMin = -1;
  const yMax = 10;
  const toY = (d18O: number) => pad.top + ((yMax - d18O) / (yMax - yMin)) * plotH;

  const quantilePath = useMemo(() => {
    return QUANTILE_5_CURVE.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.ageGa).toFixed(1)} ${toY(pt.d18O).toFixed(1)}`
    ).join(' ');
  }, [plotW, plotH]);

  const axisColor = darkTheme ? '#94a3b8' : '#475569';
  const gridColor = darkTheme ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.18)';
  const panelBg = darkTheme ? 'bg-slate-900/70 border-slate-700/70' : 'bg-white border-slate-200';
  const textPrimary = darkTheme ? 'text-slate-100' : 'text-slate-900';
  const textMuted = darkTheme ? 'text-slate-400' : 'text-slate-600';

  return (
    <div className={`rounded-xl border p-4 ${panelBg}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className={`text-xs font-mono tracking-wide ${textMuted}`}>
            n = 1 052 ANALYSES FILTRÉES (DISCORDANCE &lt; 5 % · Δ¹⁶O¹H/¹⁶O &lt; 10 %)
          </p>
          <p className={`text-sm font-semibold ${textPrimary}`}>
            δ¹⁸O (‰ VSMOW) en fonction de l’âge U-Pb (Ga)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`flex items-center rounded-lg p-0.5 text-xs ${
              darkTheme ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {(['all', '21JH-A01', '21JH-B01'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilterSample(s)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filterSample === s
                    ? darkTheme
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-900 text-white'
                    : 'hover:opacity-80'
                }`}
              >
                {s === 'all' ? 'Tous (A01+B01)' : s}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowQuantile((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              showQuantile
                ? 'border-rose-500/60 bg-rose-500/15 text-rose-300'
                : darkTheme
                ? 'border-slate-700 text-slate-400 hover:text-slate-200'
                : 'border-slate-300 text-slate-600 hover:text-slate-900'
            }`}
          >
            {showQuantile ? 'Quantile 5 % : Actif' : 'Quantile 5 % : Masqué'}
          </button>
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto cursor-crosshair select-none"
          role="img"
          aria-label="Diagramme delta 18O en fonction de l'âge U-Pb des zircons des Jack Hills"
        >
          {/* Horizontal grid lines */}
          {[0, 2, 4, 5.3, 6, 8, 10].map((val) => (
            <g key={val}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={toY(val)}
                y2={toY(val)}
                stroke={gridColor}
                strokeDasharray={val === 5.3 ? '4 4' : undefined}
              />
              {val !== 5.3 && (
                <text
                  x={pad.left - 8}
                  y={toY(val) + 4}
                  textAnchor="end"
                  fill={axisColor}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {val}
                </text>
              )}
            </g>
          ))}

          {/* Vertical age grid lines */}
          {[4.2, 4.0, 3.8, 3.6, 3.4, 3.0, 2.5, 2.0].map((age) => (
            <g key={age}>
              <line
                x1={toX(age)}
                x2={toX(age)}
                y1={pad.top}
                y2={height - pad.bottom}
                stroke={gridColor}
              />
              <text
                x={toX(age)}
                y={height - pad.bottom + 16}
                textAnchor="middle"
                fill={axisColor}
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {age.toFixed(1)}
              </text>
            </g>
          ))}

          {/* Mantle Band: 5.3 +/- 0.6 (4.7 to 5.9) */}
          <rect
            x={pad.left}
            y={toY(5.9)}
            width={plotW}
            height={toY(4.7) - toY(5.9)}
            fill={darkTheme ? 'rgba(148, 163, 184, 0.18)' : 'rgba(100, 116, 139, 0.15)'}
          />
          <text
            x={width - pad.right - 6}
            y={toY(5.3) + 3}
            textAnchor="end"
            fill={darkTheme ? '#cbd5e1' : '#334155'}
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            Manteau : 5,3 ± 0,6 ‰
          </text>

          {/* Excursion 1 Highlight: 4.13 - 3.90 Ga */}
          <rect
            x={toX(4.13)}
            y={toY(4.7)}
            width={toX(3.9) - toX(4.13)}
            height={toY(1.4) - toY(4.7)}
            fill="rgba(244, 63, 94, 0.10)"
            stroke="rgba(244, 63, 94, 0.6)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            rx="4"
          />
          <text
            x={toX(4.015)}
            y={toY(1.1)}
            textAnchor="middle"
            fill="#fb7185"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            4,13–3,90 Ga (min 2,0 ‰)
          </text>

          {/* Excursion 2 Highlight: 3.48 - 3.35 Ga */}
          <rect
            x={toX(3.48)}
            y={toY(4.7)}
            width={toX(3.35) - toX(3.48)}
            height={toY(-0.5) - toY(4.7)}
            fill="rgba(244, 63, 94, 0.10)"
            stroke="rgba(244, 63, 94, 0.6)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            rx="4"
          />
          <text
            x={toX(3.415)}
            y={toY(-0.75)}
            textAnchor="middle"
            fill="#fb7185"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            3,48–3,35 Ga (min −0,1 ‰)
          </text>

          {/* Data Points */}
          {visiblePoints.map((pt) => {
            const fill =
              pt.regime === 'sub'
                ? '#f43f5e'
                : pt.regime === 'mantle'
                ? '#94a3b8'
                : '#38bdf8';
            const isHovered = hovered?.id === pt.id;
            return (
              <circle
                key={pt.id}
                cx={toX(pt.ageGa)}
                cy={toY(pt.d18O)}
                r={isHovered ? 5.5 : pt.regime === 'sub' ? 3.2 : 2.3}
                fill={fill}
                fillOpacity={isHovered ? 1 : pt.regime === 'sub' ? 0.92 : 0.68}
                stroke={isHovered ? '#ffffff' : 'none'}
                strokeWidth={isHovered ? 1.5 : 0}
                onMouseEnter={() => setHovered(pt)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}

          {/* 5% Quantile Curve */}
          {showQuantile && (
            <path
              d={quantilePath}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Axis Labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            fill={axisColor}
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Âge U-Pb (Ga) — de l’Hadéen (gauche) au Paléoprotérozoïque (droite)
          </text>
          <text
            x={16}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
            fill={axisColor}
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            δ¹⁸O (‰ VSMOW)
          </text>
        </svg>

        {/* Crosshair HUD readout */}
        <div
          className={`mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-2 text-xs font-mono ${
            darkTheme
              ? 'border-slate-700/80 bg-slate-950/60 text-slate-300'
              : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          {hovered ? (
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-amber-400">Point #{hovered.id}</span>
              <span>Échantillon : {hovered.sample}</span>
              <span>Âge : {hovered.ageGa.toFixed(3)} Ga</span>
              <span>δ¹⁸O : {hovered.d18O.toFixed(2)} ‰</span>
              <span>Th/U : {hovered.thU.toFixed(2)}</span>
              <span>
                Régime :{' '}
                {hovered.regime === 'sub'
                  ? 'Sub-mantellique (< 4,7 ‰)'
                  : hovered.regime === 'mantle'
                  ? 'Mantellique'
                  : 'Supra-mantellique (> 5,9 ‰)'}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <span>Survolez un grain pour inspecter ses paramètres SIMS</span>
              <span className="text-sky-400">■ 67 % Supra-mantellique (&gt; 5,9 ‰)</span>
              <span className="text-slate-400">■ 28 % Mantellique (4,7–5,9 ‰)</span>
              <span className="text-rose-400">■ 5 % Sub-mantellique (&lt; 4,7 ‰)</span>
              {showQuantile && <span className="text-amber-400">— Quantile 5 %</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface FractionationProps {
  darkTheme?: boolean;
}

export const FractionationTempChart: React.FC<FractionationProps> = ({ darkTheme = true }) => {
  const [tempC, setTempC] = useState(360);

  // Simplified thermodynamic mineral-water fractionation curve: Δ18O(rock-water) ≈ 3.1 * (10^6 / T_K^2) - 3.3
  const computeDelta = (tCelsius: number) => {
    const tK = tCelsius + 273.15;
    return 3.1 * (1e6 / (tK * tK)) - 3.3;
  };

  // Resulting altered crust & zircon d18O with meteoric water (d18O_fluid ≈ -6‰) vs seawater (0‰)
  const deltaRockWater = computeDelta(tempC);
  const alteredRockMeteoric = -5.5 + deltaRockWater + 2.5; // buffered rock-fluid exchange
  const alteredRockSeawater = 0.0 + deltaRockWater + 3.4;

  const isHighTemp = tempC >= 300;
  const isLowTemp = tempC <= 200;

  const width = 560;
  const height = 240;
  const pad = { top: 20, right: 20, bottom: 38, left: 50 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toX = (t: number) => pad.left + ((t - 50) / (500 - 50)) * plotW;
  const toY = (d: number) => pad.top + ((28 - d) / (28 - -2)) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let t = 50; t <= 500; t += 10) {
      pts.push(`${t === 50 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(computeDelta(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const textPrimary = darkTheme ? 'text-slate-100' : 'text-slate-900';
  const textMuted = darkTheme ? 'text-slate-400' : 'text-slate-600';
  const cardBg = darkTheme ? 'bg-slate-900/70 border-slate-700/70' : 'bg-white border-slate-200';

  return (
    <div className={`rounded-xl border p-4 ${cardBg}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className={`text-xs font-mono ${textMuted}`}>
            THERMODYNAMIQUE DU FRACTIONNEMENT OXYGÈNE
          </p>
          <p className={`text-sm font-semibold ${textPrimary}`}>
            Effet de la température d’interaction fluide–roche sur Δ¹⁸O
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span
            className={`px-2.5 py-1 rounded-md font-medium ${
              isHighTemp
                ? 'bg-rose-500/15 text-rose-400 border border-rose-500/40'
                : isLowTemp
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/40'
                : 'bg-amber-500/15 text-amber-400 border border-amber-500/40'
            }`}
          >
            {isHighTemp
              ? '▲ HAUTE T (> 300 °C) : APPAUVRISSEMENT ¹⁸O'
              : isLowTemp
              ? '● BASSE T (< 200 °C) : ENRICHISSEMENT ¹⁸O'
              : '◆ ZONE DE TRANSITION (200–300 °C)'}
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {/* Low T zone (<200C) */}
        <rect
          x={toX(50)}
          y={pad.top}
          width={toX(200) - toX(50)}
          height={plotH}
          fill="rgba(56, 189, 248, 0.08)"
        />
        {/* High T zone (>300C) */}
        <rect
          x={toX(300)}
          y={pad.top}
          width={toX(500) - toX(300)}
          height={plotH}
          fill="rgba(244, 63, 94, 0.08)"
        />

        {[0, 5, 10, 15, 20, 25].map((yVal) => (
          <g key={yVal}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={toY(yVal)}
              y2={toY(yVal)}
              stroke={darkTheme ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.18)'}
            />
            <text
              x={pad.left - 8}
              y={toY(yVal) + 3}
              textAnchor="end"
              fill={darkTheme ? '#94a3b8' : '#475569'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              {yVal > 0 ? `+${yVal}` : yVal}
            </text>
          </g>
        ))}

        {[100, 200, 300, 400, 500].map((t) => (
          <g key={t}>
            <line
              x1={toX(t)}
              x2={toX(t)}
              y1={pad.top}
              y2={height - pad.bottom}
              stroke={darkTheme ? 'rgba(148,163,184,0.14)' : 'rgba(100,116,139,0.18)'}
              strokeDasharray={t === 300 ? '4 3' : undefined}
            />
            <text
              x={toX(t)}
              y={height - pad.bottom + 15}
              textAnchor="middle"
              fill={darkTheme ? '#94a3b8' : '#475569'}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              {t} °C
            </text>
          </g>
        ))}

        <path d={curvePath} fill="none" stroke="#f59e0b" strokeWidth="2.5" />

        {/* Current T marker */}
        <line
          x1={toX(tempC)}
          x2={toX(tempC)}
          y1={pad.top}
          y2={height - pad.bottom}
          stroke={isHighTemp ? '#f43f5e' : '#38bdf8'}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <circle
          cx={toX(tempC)}
          cy={toY(deltaRockWater)}
          r="5.5"
          fill={isHighTemp ? '#f43f5e' : '#38bdf8'}
          stroke="#ffffff"
          strokeWidth="1.5"
        />

        <text
          x={pad.left + plotW / 2}
          y={height - 6}
          textAnchor="middle"
          fill={darkTheme ? '#94a3b8' : '#475569'}
          fontSize="10.5"
        >
          Température d’échange hydrothermal (°C)
        </text>
        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          fill={darkTheme ? '#94a3b8' : '#475569'}
          fontSize="10.5"
        >
          Δ¹⁸O roche–eau (‰)
        </text>
      </svg>

      <div className="mt-3 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="temp-slider"
            className={`text-xs font-medium whitespace-nowrap ${textPrimary}`}
          >
            Température du fluide : <span className="font-mono text-amber-400">{tempC} °C</span>
          </label>
          <input
            id="temp-slider"
            type="range"
            min={50}
            max={500}
            step={10}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
          <div
            className={`rounded-lg border p-2.5 ${
              darkTheme ? 'border-slate-700/80 bg-slate-950/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className={textMuted}>Δ¹⁸O (roche–eau)</div>
            <div className={`text-base font-semibold mt-0.5 ${textPrimary}`}>
              {deltaRockWater >= 0 ? `+${deltaRockWater.toFixed(1)}` : deltaRockWater.toFixed(1)} ‰
            </div>
          </div>
          <div
            className={`rounded-lg border p-2.5 ${
              darkTheme ? 'border-slate-700/80 bg-slate-950/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className={textMuted}>Zircon (avec Eau de mer)</div>
            <div className={`text-base font-semibold mt-0.5 ${textPrimary}`}>
              {alteredRockSeawater.toFixed(1)} ‰
            </div>
          </div>
          <div
            className={`rounded-lg border p-2.5 ${
              darkTheme ? 'border-slate-700/80 bg-slate-950/50' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className={textMuted}>Zircon (avec Eau météorique)</div>
            <div
              className={`text-base font-semibold mt-0.5 ${
                alteredRockMeteoric < 4.7 ? 'text-rose-400' : textPrimary
              }`}
            >
              {alteredRockMeteoric.toFixed(1)} ‰
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface MonteCarloProps {
  darkTheme?: boolean;
}

export const MonteCarloMixingChart: React.FC<MonteCarloProps> = ({ darkTheme = true }) => {
  const [scenario, setScenario] = useState<'seawater' | 'mixed'>('mixed');
  const [meteoricShare, setMeteoricShare] = useState(22);

  // Bins from -1 to +10 permil (width 0.5)
  const bins = useMemo(() => {
    const centers = [
      -0.5, 0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0,
      8.5, 9.0, 9.5,
    ];
    return centers.map((c) => {
      // Main peak around 6.0 permil (seawater-dominated low/mid-T alteration)
      const mainPeak = 24 * Math.exp(-Math.pow((c - 6.0) / 1.45, 2));
      const seawaterHighT = c >= 3.0 ? 5.5 * Math.exp(-Math.pow((c - 4.2) / 0.85, 2)) : 0;
      const meteoricTail =
        scenario === 'mixed'
          ? (meteoricShare / 20) * 6.2 * Math.exp(-Math.pow((c - 2.1) / 1.55, 2))
          : 0;
      const value = mainPeak + seawaterHighT + meteoricTail;
      return { center: c, density: Number(value.toFixed(2)) };
    });
  }, [scenario, meteoricShare]);

  const maxDensity = 28;
  const textPrimary = darkTheme ? 'text-slate-100' : 'text-slate-900';
  const textMuted = darkTheme ? 'text-slate-400' : 'text-slate-600';
  const cardBg = darkTheme ? 'bg-slate-900/70 border-slate-700/70' : 'bg-white border-slate-200';

  return (
    <div className={`rounded-xl border p-4 ${cardBg}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className={`text-xs font-mono ${textMuted}`}>
            SIMULATIONS MONTE-CARLO (MÉLANGE MAGMA–CROÛTE–FLUIDE)
          </p>
          <p className={`text-sm font-semibold ${textPrimary}`}>
            Distribution simulée du δ¹⁸O dans les zircons hadéens
          </p>
        </div>

        <div
          className={`flex items-center rounded-lg p-0.5 text-xs ${
            darkTheme ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <button
            type="button"
            onClick={() => setScenario('seawater')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
              scenario === 'seawater'
                ? 'bg-sky-500 text-slate-950'
                : 'hover:opacity-80'
            }`}
          >
            Eau de mer seule
          </button>
          <button
            type="button"
            onClick={() => setScenario('mixed')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
              scenario === 'mixed'
                ? 'bg-amber-500 text-slate-950'
                : 'hover:opacity-80'
            }`}
          >
            Eau de mer + Eau météorique
          </button>
        </div>
      </div>

      {/* Histogram bars */}
      <div className="relative pt-4 pb-2">
        <div className="flex items-end gap-1 h-44 border-b border-slate-700/60 px-1 relative">
          {/* Seawater floor line at 3.0 permil (index 7 of 21) */}
          <div
            className="absolute top-0 bottom-0 border-l border-dashed border-sky-400/80 pointer-events-none"
            style={{ left: `${(7.5 / bins.length) * 100}%` }}
          >
            <span className="block -translate-x-1/2 -translate-y-1 bg-slate-950/90 px-1.5 py-0.5 rounded text-[10px] font-mono text-sky-300 whitespace-nowrap">
              Plancher eau de mer (~3,0 ‰)
            </span>
          </div>

          {bins.map((b) => {
            const pct = Math.min(100, (b.density / maxDensity) * 100);
            const isBelowFloor = b.center < 3.0;
            const isSubMantle = b.center < 4.7;
            const barColor = isBelowFloor
              ? 'bg-rose-500'
              : isSubMantle
              ? 'bg-amber-400'
              : 'bg-sky-400/85';
            return (
              <div
                key={b.center}
                className="flex-1 flex flex-col items-center justify-end h-full group relative"
              >
                <div
                  className={`w-full rounded-t transition-all duration-200 ${barColor}`}
                  style={{ height: `${Math.max(2, pct)}%` }}
                  title={`δ¹⁸O = ${b.center.toFixed(1)} ‰ · Fréquence relative : ${b.density.toFixed(1)} %`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex justify-between text-[10px] font-mono mt-1.5 px-1 text-slate-400">
          <span>−0,5 ‰</span>
          <span className="text-rose-400">2,0 ‰ (4,0 Ga)</span>
          <span className="text-sky-400">3,0 ‰</span>
          <span>5,3 ‰ (Manteau)</span>
          <span>6,0 ‰ (Pic)</span>
          <span>9,5 ‰</span>
        </div>
      </div>

      {scenario === 'mixed' ? (
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="meteoric-slider" className={`text-xs font-medium ${textPrimary}`}>
              Apport hydrothermal météorique (eau douce) :{' '}
              <span className="font-mono text-amber-400">{meteoricShare} %</span>
            </label>
            <input
              id="meteoric-slider"
              type="range"
              min={5}
              max={35}
              step={1}
              value={meteoricShare}
              onChange={(e) => setMeteoricShare(Number(e.target.value))}
              className="w-48 accent-amber-500 cursor-pointer"
            />
          </div>
          <p className={`text-xs ${textMuted}`}>
            L’incorporation d’eau douce distillée (δ¹⁸O ≪ 0 ‰) permet de reproduire la queue
            isotopique jusqu’à <span className="font-mono text-rose-400">2,0 ‰ (4,0 Ga)</span> et{' '}
            <span className="font-mono text-rose-400">−0,1 ‰ (3,4 Ga)</span>.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs text-sky-300">
          Impossible de franchir le plancher de ~3,0 ‰ avec de l’eau de mer seule : les valeurs
          hadéennes (2,0 ‰) et paléoarchéennes (−0,1 ‰) restent inexpliquées.
        </p>
      )}
    </div>
  );
};

interface CrossSectionProps {
  darkTheme?: boolean;
}

export const HadeanCrossSectionDiagram: React.FC<CrossSectionProps> = ({ darkTheme = true }) => {
  const [activeStage, setActiveStage] = useState<'evap' | 'rain' | 'hydro' | 'melt'>('hydro');

  const stages = {
    evap: {
      title: "1. Évaporation océanique & Distillation de Rayleigh",
      detail:
        "L’océan hadéen (~0 ‰) s’évapore préférentiellement en ¹⁶O léger. Les masses d’air humides s’appauvrissent progressivement en ¹⁸O en migrant vers les reliefs émergés.",
    },
    rain: {
      title: "2. Précipitations météoriques sur croûte émergée (≥ 4,0 Ga)",
      detail:
        "L’eau douce de pluie (δ¹⁸O fortement négatif) s’abat sur une topographie protocontinentale subaérienne, prouvant l’absence d’un océan global continu.",
    },
    hydro: {
      title: "3. Infiltration profonde & Hydrothermalisme (> 300 °C)",
      detail:
        "L’eau météorique percole dans des réseaux de fractures jusqu’à quelques km de profondeur, hydratant la protocrûte mafique à haute température et abaissant son δ¹⁸O sous 4,7 ‰.",
    },
    melt: {
      title: "4. Anatexie crustale & Cristallisation de zircons à ~2,0 ‰",
      detail:
        "La fusion partielle ou l’assimilation répétée de cette croûte hydratée génère des magmas appauvris en ¹⁸O cristallisant des zircons à zonage oscillatoire (2,0 ‰ à 4,0 Ga).",
    },
  };

  return (
    <div
      className={`rounded-xl border p-4 ${
        darkTheme ? 'bg-slate-900/75 border-slate-700/70' : 'bg-white border-slate-200'
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className={`text-sm font-semibold ${darkTheme ? 'text-slate-100' : 'text-slate-900'}`}>
          Coupe lithosphérique synthétique du cycle hydrologique hadéen (~4,0 Ga)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['evap', '1. Évaporation'],
              ['rain', '2. Pluie douce'],
              ['hydro', '3. Hydrothermalisme'],
              ['melt', '4. Anatexie'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveStage(id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeStage === id
                  ? 'bg-amber-500 text-slate-950'
                  : darkTheme
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 640 230" className="w-full h-auto rounded-lg bg-slate-950/80">
        {/* Sky */}
        <rect x="0" y="0" width="640" height="115" fill="#0b1325" />
        {/* Ocean on left */}
        <rect x="0" y="95" width="230" height="45" fill="#0369a1" fillOpacity="0.85" />
        <text x="85" y="122" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="600">
          Océan primitif (~0 ‰)
        </text>

        {/* Emerged Protocontinent on right */}
        <path
          d="M 190 140 L 250 85 L 350 58 L 445 72 L 540 62 L 640 80 L 640 230 L 0 230 L 0 140 Z"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="1.2"
        />

        {/* Deep hot crust / magma chamber */}
        <ellipse
          cx="430"
          cy="192"
          rx="115"
          ry="30"
          fill={activeStage === 'melt' ? '#dc2626' : '#991b1b'}
          fillOpacity={activeStage === 'melt' ? 0.78 : 0.45}
          stroke="#f97316"
          strokeWidth="1.5"
        />
        <text x="430" y="196" textAnchor="middle" fill="#fef3c7" fontSize="10.5" fontWeight="600">
          Fusion partielle / Magmas (Zircons δ¹⁸O ≈ 2,0 ‰)
        </text>

        {/* Evaporation arrows */}
        <g
          opacity={activeStage === 'evap' ? 1 : 0.5}
          onClick={() => setActiveStage('evap')}
          className="cursor-pointer"
        >
          <path
            d="M 75 90 Q 85 65 75 45 M 115 90 Q 125 65 115 45"
            stroke="#38bdf8"
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 3"
          />
          <text x="95" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="10">
            Évaporation (¹⁶O privilégié)
          </text>
        </g>

        {/* Rain cloud + Meteoric precipitation */}
        <g
          opacity={activeStage === 'rain' ? 1 : 0.55}
          onClick={() => setActiveStage('rain')}
          className="cursor-pointer"
        >
          <path
            d="M 285 32 Q 305 14 335 22 Q 365 10 395 25 Q 425 22 430 38 Q 410 48 300 45 Z"
            fill="#475569"
          />
          <line x1="325" y1="48" x2="318" y2="75" stroke="#60a5fa" strokeWidth="2" />
          <line x1="355" y1="48" x2="348" y2="70" stroke="#60a5fa" strokeWidth="2" />
          <line x1="385" y1="48" x2="378" y2="72" stroke="#60a5fa" strokeWidth="2" />
          <text x="445" y="36" fill="#93c5fd" fontSize="10" fontWeight="600">
            Pluie météorique (δ¹⁸O ≪ 0 ‰)
          </text>
        </g>

        {/* Hydrothermal infiltration */}
        <g
          opacity={activeStage === 'hydro' ? 1 : 0.55}
          onClick={() => setActiveStage('hydro')}
          className="cursor-pointer"
        >
          <path
            d="M 355 72 L 365 115 L 385 152"
            stroke="#38bdf8"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="5 3"
          />
          <path
            d="M 425 78 L 420 120 L 425 155"
            stroke="#38bdf8"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="5 3"
          />
          <rect
            x="335"
            y="112"
            width="165"
            height="24"
            rx="4"
            fill="#0f172a"
            fillOpacity="0.88"
            stroke="#f59e0b"
            strokeWidth="1"
          />
          <text x="417" y="128" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">
            Hydrothermalisme &gt; 300 °C
          </text>
        </g>
      </svg>

      <div
        className={`mt-3 rounded-lg border p-3 ${
          darkTheme
            ? 'border-slate-700/80 bg-slate-950/60 text-slate-200'
            : 'border-slate-200 bg-slate-50 text-slate-800'
        }`}
      >
        <p className="text-xs font-semibold text-amber-400">{stages[activeStage].title}</p>
        <p className={`mt-1 text-xs leading-relaxed ${darkTheme ? 'text-slate-300' : 'text-slate-700'}`}>
          {stages[activeStage].detail}
        </p>
      </div>
    </div>
  );
};
