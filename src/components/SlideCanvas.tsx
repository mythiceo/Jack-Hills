import React, { useState } from 'react';
import { SlideData } from '../data/presentationData';
import {
  FractionationTempChart,
  HadeanCrossSectionDiagram,
  MonteCarloMixingChart,
  OxygenAgeScatterChart,
} from './ScientificCharts';

const IMG_ZIRCON = '/src/assets/images/zircon_cl_macro_1797380637590.jpg';
const IMG_OUTCROP = '/src/assets/images/jack_hills_outcrop_1797380636558.jpg';
const IMG_HADEAN = '/src/assets/images/hadean_early_earth_1797380638464.jpg';

interface SlideCanvasProps {
  slide: SlideData;
  isFullscreen?: boolean;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ slide, isFullscreen = false }) => {
  // Interactive local states for slide-specific explorations
  const [selectedEpoch, setSelectedEpoch] = useState<number>(2);
  const [selectedSpot, setSelectedSpot] = useState<number>(0);
  const [showFilteredOnly, setShowFilteredOnly] = useState<boolean>(true);
  const [selectedLimitIdx, setSelectedLimitIdx] = useState<number | null>(null);

  const epochs = [
    { age: '4,54 Ga', label: 'Accrétion terrestre', detail: 'Formation de la Terre et différenciation noyau–manteau.' },
    { age: '4,404 Ga', label: 'Plus ancien zircon (W74)', detail: 'Premier témoin minéral de croûte granitique hydratée aux Jack Hills.' },
    { age: '4,00 Ga', label: 'Cycle hydrologique actif (−500 Ma)', detail: 'Excursion δ¹⁸O jusqu’à 2,0 ‰ : preuve directe d’eau douce météorique et de terres émergées.' },
    { age: '3,48 Ga', label: 'Premiers stromatolites', detail: 'Ancienne limite admise pour les preuves d’eau douce et niches continentales.' },
    { age: '3,10 Ga', label: 'Dépôt métasédiments Jack Hills', detail: 'Sédimentation des échantillons 21JH-A01 (W74) et 21JH-B01.' },
  ];

  const simsSpots = [
    {
      id: 'Spot #1 (Domaine magmatique)',
      x: '42%',
      y: '46%',
      age: '4 002 ± 14 Ma',
      d18O: '2,0 ± 0,1 ‰',
      thU: '0,46',
      oh: 'Δ¹⁶O¹H/¹⁶O = 3,2 % (< 10 %)',
      status: 'VALIDÉ · Sub-mantellique',
      valid: true,
    },
    {
      id: 'Spot #2 (Bordure oscillatoire)',
      x: '68%',
      y: '52%',
      age: '4 102 ± 18 Ma',
      d18O: '4,2 ± 0,1 ‰',
      thU: '0,51',
      oh: 'Δ¹⁶O¹H/¹⁶O = 4,8 % (< 10 %)',
      status: 'VALIDÉ · Transition',
      valid: true,
    },
    {
      id: 'Spot #3 (Fracture métamicte)',
      x: '51%',
      y: '24%',
      age: 'Discordance > 12 %',
      d18O: 'Écart OH > 18 %',
      thU: '0,11 (altéré)',
      oh: 'Δ¹⁶O¹H/¹⁶O = 19,4 % (Rejeté)',
      status: 'EXCLU · Hydratation secondaire',
      valid: false,
    },
  ];

  const limitsMatrix = [
    {
      risk: 'Altération métamicte (dommages α)',
      detail: 'La désintégration de U et Th fragilise le réseau cristallin et facilite les échanges isotopiques tardifs.',
      guard: 'Garde-fou : imagerie CL/RL, discordance U-Pb < 5 % et contrôle direct ¹⁶O¹H/¹⁶O < 10 %.',
    },
    {
      risk: 'Perte du contexte pétrogénétique',
      detail: 'Les zircons sont détritiques et isolés de leur roche mère hadéenne.',
      guard: 'Limite persistante : mécanisme tectonique exact (proto-subduction, heat-pipe, impacts) non tranché.',
    },
    {
      risk: 'Rareté statistique du signal (< 1 %)',
      detail: '5 % des grains sont sub-mantelliques et 16 % de ceux-ci (< 1 % du total) sont < 2,8 ‰.',
      guard: 'Biais de préservation différentielle : cohérence statistique assurée sur n = 1 052 et deux lithologies.',
    },
    {
      risk: 'Hypothèses du modèle océanique hadéen',
      detail: 'Les bornes du modèle de mélange dépendent du δ¹⁸O marin supposé à 4,0 Ga.',
      guard: 'Sensibilité paramétrique : océan hadéen encore débattu entre ~0 ‰ et valeurs légèrement négatives.',
    },
  ];

  // Slide 1: Dedicated Mineral Slate Hero Title Slide
  if (slide.id === 1) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] text-slate-100 ${
          isFullscreen ? 'min-h-[78vh] flex flex-col justify-between p-10 lg:p-14' : 'p-7 lg:p-10'
        }`}
      >
        {/* Top Amber Zircon Accent Band */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-amber-400 to-sky-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400">
                <span>01. SOUTENANCE MASTER 1</span>
                <span aria-hidden="true">·</span>
                <span>GÉODYNAMIQUE DE LA LITHOSPHÈRE</span>
                <span aria-hidden="true">·</span>
                <span>NATURE GEOSCIENCE (2024)</span>
              </div>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                {slide.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-300 italic">
                « {slide.bullets[0].text} »
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div>
                <p className="text-xs font-mono text-slate-400">AUTEURS &amp; PUBLICATION</p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  H. Gamaleldien et al. (Curtin / Khalifa Univ.)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Nature Geoscience, vol. 17, pp. 560–565 · DOI : 10.1038/s41561-024-01450-0
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-slate-400">MÉTHODOLOGIE &amp; CIBLE</p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  Couplage U-Pb &amp; δ¹⁸O in situ (LG-SIMS)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Zircons détritiques hadéens · Jack Hills (Australie-Occidentale)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
              <div>
                <p className="text-xs font-mono text-amber-400">PRÉSENTATEUR</p>
                <p className="text-base font-semibold text-white">ABBACHE Massinissa</p>
              </div>
              <div className="text-right font-mono text-xs text-slate-400">
                <p>10 Diapositives · 10–12 min</p>
                <p className="text-slate-300">n = 1 052 analyses validées</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-700/70 bg-slate-950 min-h-[260px]">
            <img
              src={IMG_ZIRCON}
              alt="Cristal de zircon hadéen en cathodoluminescence montrant un zonage oscillatoire magmatique"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex flex-col justify-end p-4">
              <p className="text-xs font-mono text-amber-300">ARCHIVE MINÉRALE HADÉENNE</p>
              <p className="text-xs text-slate-200 mt-1">
                Zonage oscillatoire magmatique en cathodoluminescence (CL) · Témoin direct de la
                croûte primitive ≥ 4,0 Ga.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Slide Shell (Slides 2–10)
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] text-slate-100 ${
        isFullscreen ? 'min-h-[78vh] flex flex-col justify-between p-8 lg:p-10' : 'p-6 lg:p-8'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/80 via-slate-700 to-sky-500/70" />

      {/* Slide Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <span>{String(slide.id).padStart(2, '0')} / 10</span>
            <span aria-hidden="true">·</span>
            <span>{slide.axeLabel}</span>
          </div>
          <h2 className="mt-1.5 font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug [text-wrap:balance]">
            {slide.title}
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-400 whitespace-nowrap shrink-0">
          Gamaleldien et al. (2024) · Nature Geoscience
        </span>
      </div>

      {/* Main Slide Content */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Key Points Column (for text + synthesis) */}
        <div
          className={`${
            slide.id === 5 || slide.id === 8 ? 'lg:col-span-5' : 'lg:col-span-5'
          } space-y-3`}
        >
          {slide.bullets.map((b, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 transition-colors hover:border-slate-700"
            >
              <p className="text-xs font-mono text-amber-400">{b.label}</p>
              <p className="mt-1 text-sm text-slate-200 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>

        {/* Right Interactive Visual Column */}
        <div className="lg:col-span-7 space-y-4">
          {slide.id === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="relative rounded-xl overflow-hidden border border-slate-700/70 bg-slate-950 min-h-[190px]">
                  <img
                    src={IMG_OUTCROP}
                    alt="Affleurement de métaconglomérat et quartzite des Jack Hills, Australie-Occidentale"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex flex-col justify-end p-3">
                    <p className="text-[11px] font-mono text-amber-300">TERRANE DE NARRYER</p>
                    <p className="text-xs text-slate-200">
                      Ceinture des Jack Hills · Craton de Yilgarn
                    </p>
                  </div>
                </div>

                {/* Schematic Western Australia Locator Map */}
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5 flex flex-col justify-between">
                  <p className="text-xs font-mono text-slate-400">
                    LOCALISATION GÉOLOGIQUE (EXTENDED DATA FIG. 1)
                  </p>
                  <svg viewBox="0 0 280 150" className="w-full h-32 my-1">
                    <path
                      d="M 45 25 L 155 15 L 195 35 L 220 95 L 185 135 L 70 130 L 35 85 Z"
                      fill="#1e293b"
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <ellipse
                      cx="112"
                      cy="88"
                      rx="46"
                      ry="32"
                      fill="rgba(56, 189, 248, 0.14)"
                      stroke="#38bdf8"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <text x="115" y="102" textAnchor="middle" fill="#93c5fd" fontSize="9">
                      Craton de Yilgarn
                    </text>
                    <circle cx="96" cy="58" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                    <text x="108" y="61" fill="#fbbf24" fontSize="10" fontWeight="600">
                      Jack Hills (W74)
                    </text>
                    <text x="108" y="73" fill="#cbd5e1" fontSize="8.5">
                      Terrane de Narryer
                    </text>
                  </svg>
                  <p className="text-[11px] text-slate-400">
                    Zircons jusqu’à <span className="font-mono text-slate-200">4,404 Ga</span> dans
                    des métasédiments à ~3,1 Ga.
                  </p>
                </div>
              </div>

              {/* Interactive Timeline */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4">
                <p className="text-xs font-mono text-slate-400 mb-3">
                  FRISE CHRONOLOGIQUE HADÉENNE — CLIQUEZ UN REPÈRE TEMPOREL
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {epochs.map((ep, idx) => (
                    <button
                      key={ep.age}
                      type="button"
                      onClick={() => setSelectedEpoch(idx)}
                      className={`p-2 rounded-lg border text-left transition-colors ${
                        selectedEpoch === idx
                          ? 'border-amber-500 bg-amber-500/15 text-white'
                          : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-mono text-xs font-semibold text-amber-400">
                        {ep.age}
                      </div>
                      <div className="text-[11px] mt-0.5 line-clamp-2">{ep.label}</div>
                    </button>
                  ))}
                </div>
                <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-200">
                  <span className="font-mono font-semibold text-amber-400">
                    {epochs[selectedEpoch].age} — {epochs[selectedEpoch].label} :
                  </span>{' '}
                  {epochs[selectedEpoch].detail}
                </div>
              </div>
            </div>
          )}

          {slide.id === 3 && (
            <div className="space-y-4">
              {/* Selection Workflow */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4">
                <p className="text-xs font-mono text-slate-400 mb-2.5">
                  CHAÎNE DE SÉLECTION PÉTROGRAPHIQUE
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    ['1. Échantillons', '21JH-A01 (W74) & 21JH-B01'],
                    ['2. Tri massif', '> 5 000 grains (< 0,5 mm)'],
                    ['3. Imagerie CL/RL', 'Lumière réfléchie & CL'],
                    ['4. Cibles SIMS', '1 371 grains magmatiques'],
                  ].map(([step, val]) => (
                    <div
                      key={step}
                      className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5"
                    >
                      <div className="font-mono text-amber-400">{step}</div>
                      <div className="mt-1 text-slate-200 font-medium">{val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive CL Zircon Spot Inspector */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="text-xs font-semibold text-slate-100">
                    Inspecteur interactif de spots SIMS en cathodoluminescence (CL)
                  </p>
                  <span className="text-[11px] font-mono text-slate-400">
                    Cliquez sur un spot
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-7 relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 h-52">
                    <img
                      src={IMG_ZIRCON}
                      alt="Zircon en cathodoluminescence avec spots d'analyse SIMS simulés"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-90"
                    />
                    {simsSpots.map((sp, i) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setSelectedSpot(i)}
                        style={{ left: sp.x, top: sp.y }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold transition-transform ${
                          selectedSpot === i ? 'scale-125 ring-2 ring-white' : 'hover:scale-110'
                        } ${
                          sp.valid
                            ? 'border-sky-300 bg-sky-600/80 text-white'
                            : 'border-rose-300 bg-rose-600/85 text-white'
                        }`}
                        title={sp.id}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <div className="sm:col-span-5 rounded-lg border border-slate-800 bg-slate-950/70 p-3 space-y-2 text-xs font-mono">
                    <p
                      className={`font-semibold ${
                        simsSpots[selectedSpot].valid ? 'text-sky-300' : 'text-rose-400'
                      }`}
                    >
                      {simsSpots[selectedSpot].status}
                    </p>
                    <p className="text-slate-300 font-sans font-medium">
                      {simsSpots[selectedSpot].id}
                    </p>
                    <div className="pt-1 border-t border-slate-800 space-y-1 text-slate-300">
                      <p>U-Pb : {simsSpots[selectedSpot].age}</p>
                      <p>δ¹⁸O : {simsSpots[selectedSpot].d18O}</p>
                      <p>Th/U : {simsSpots[selectedSpot].thU}</p>
                      <p>{simsSpots[selectedSpot].oh}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {slide.id === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-sky-400">01 · INSTRUMENTATION</p>
                  <p className="mt-1 text-sm font-semibold text-white">LG-SIMS</p>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    CAMECA IMS 1280-HR (Pékin) + réplication de 25 grains sur IMS 1300-HR³ (Curtin).
                    Spot ~10–20 µm.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-amber-400">02 · 4 TRACEURS COUPLÉS</p>
                  <ul className="mt-1.5 space-y-1 text-xs font-mono text-slate-200">
                    <li>• U-Pb (âge cristallisation)</li>
                    <li>• δ¹⁸O (± 0,1 ‰ VSMOW)</li>
                    <li>• Th/U (origine ignée)</li>
                    <li>• ¹⁶O¹H/¹⁶O (hydratation)</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-emerald-400">03 · VERROU QUALITÉ</p>
                  <p className="mt-1 text-sm font-semibold text-white">Filtrage double seuil</p>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    Discordance U-Pb &lt; 5 % et Δ¹⁶O¹H/¹⁶O &lt; 10 % par rapport aux standards.
                  </p>
                </div>
              </div>

              {/* Interactive Quality Filter Simulator */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs font-mono text-slate-400">BILAN DE FILTRAGE ANALYTIQUE</p>
                    <p className="text-sm font-semibold text-white">
                      Impact des seuils de qualité sur la cohorte analysée
                    </p>
                  </div>
                  <div className="flex items-center rounded-lg bg-slate-800 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setShowFilteredOnly(false)}
                      className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                        !showFilteredOnly ? 'bg-slate-200 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Cibles CL (1 371)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFilteredOnly(true)}
                      className={`px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                        showFilteredOnly ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
                      }`}
                    >
                      Validées (1 052)
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="h-4 w-full rounded-md bg-slate-800 overflow-hidden flex">
                    <div
                      className="bg-emerald-500 h-full transition-all duration-300"
                      style={{ width: showFilteredOnly ? '76.7%' : '100%' }}
                    />
                    {showFilteredOnly && (
                      <div
                        className="bg-rose-500/80 h-full transition-all duration-300"
                        style={{ width: '23.3%' }}
                      />
                    )}
                  </div>
                  <div className="flex flex-wrap justify-between text-xs font-mono">
                    <span className="text-emerald-400">
                      ● {showFilteredOnly ? '1 052 analyses conservées (76,7 %)' : '1 371 cibles magmatiques sélectionnées en CL'}
                    </span>
                    {showFilteredOnly && (
                      <span className="text-rose-400">
                        ✖ 319 écartées (discordance ≥ 5 % ou ΔOH ≥ 10 %)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {slide.id === 5 && <OxygenAgeScatterChart compact darkTheme />}

          {slide.id === 6 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3.5">
                  <p className="text-xs font-mono text-sky-400">● BASSE TEMPÉRATURE (&lt; 200 °C)</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Altération supergène → Zircons &gt; 5,9 ‰
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Eau + basalte → argiles/sédiments enrichis en ¹⁸O → fusion → magmas
                    supra-mantelliques.
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3.5">
                  <p className="text-xs font-mono text-rose-400">▲ HAUTE TEMPÉRATURE (&gt; 300 °C)</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Hydrothermalisme → Zircons &lt; 4,7 ‰
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Infiltration fluide chaud → croûte hydratée appauvrie en ¹⁸O → anatexie peu
                    profonde.
                  </p>
                </div>
              </div>

              <FractionationTempChart darkTheme />
            </div>
          )}

          {slide.id === 7 && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                <p className="text-xs font-mono text-amber-400 mb-1.5">
                  DISTILLATION ATMOSPHÉRIQUE DE RAYLEIGH
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                  <span>Évaporation océanique (¹⁶O privilégié)</span>
                  <span className="text-amber-400">→</span>
                  <span>Nuages appauvris en ¹⁸O</span>
                  <span className="text-amber-400">→</span>
                  <span className="font-mono text-sky-300">
                    Précipitations continentales (δ¹⁸O ≪ 0 ‰)
                  </span>
                </div>
              </div>
              <MonteCarloMixingChart darkTheme />
            </div>
          )}

          {slide.id === 8 && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-slate-700/70 h-36">
                <img
                  src={IMG_HADEAN}
                  alt="Reconstitution artistique de la Terre hadéenne avec protocontinents émergés et précipitations météoriques"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent flex items-end p-3.5">
                  <div>
                    <p className="text-[11px] font-mono text-amber-300">TERRE HADÉENNE À ~4,0 GA</p>
                    <p className="text-xs text-slate-200 max-w-md">
                      Coexistence de reliefs émergés, de précipitations météoriques et de systèmes
                      hydrothermaux superficiels (&lt; 600 Ma après l’accrétion).
                    </p>
                  </div>
                </div>
              </div>

              <HadeanCrossSectionDiagram darkTheme />
            </div>
          )}

          {slide.id === 9 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {limitsMatrix.map((item, idx) => {
                const isOpen = selectedLimitIdx === idx;
                return (
                  <button
                    key={item.risk}
                    type="button"
                    onClick={() => setSelectedLimitIdx(isOpen ? null : idx)}
                    className={`text-left rounded-xl border p-4 transition-colors ${
                      isOpen
                        ? 'border-amber-500/70 bg-slate-900'
                        : 'border-slate-700/70 bg-slate-900/60 hover:border-slate-600'
                    }`}
                  >
                    <p className="text-xs font-mono text-rose-400">
                      0{idx + 1} · RISQUE / LIMITE
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{item.risk}</p>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                    <div className="mt-3 pt-2.5 border-t border-slate-800 text-xs text-emerald-300 leading-relaxed">
                      {item.guard}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {slide.id === 10 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-amber-400">CROÛTE ÉMERGÉE</p>
                  <p className="mt-1 text-lg font-mono font-bold text-white">≥ 4,0 Ga</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Topographie subaérienne contemporaine des plus anciens vestiges.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-sky-400">EAU DOUCE MÉTÉORIQUE</p>
                  <p className="mt-1 text-lg font-mono font-bold text-white">2,0 ‰</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Signature à 4,0 Ga (−0,1 ‰ à 3,4 Ga) imposée par Monte-Carlo.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-3.5">
                  <p className="text-xs font-mono text-emerald-400">BERCEAU PRÉBIOTIQUE</p>
                  <p className="mt-1 text-lg font-mono font-bold text-white">&lt; 600 Ma</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Eau douce, continents et hydrothermalisme réunis très tôt.
                  </p>
                </div>
              </div>

              {/* Avant vs Après Gamaleldien et al. (2024) */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 space-y-3">
                <p className="text-xs font-mono text-slate-400">
                  BASCULE PARADIGMATIQUE : AVANT vs APRÈS GAMALELDIEN ET AL. (2024)
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-400">Consensus antérieur (eau douce)</span>
                    <span className="font-mono text-slate-300">~3,5–3,7 Ga</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-slate-500 w-[45%]" />
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-amber-300 font-medium">
                      Gamaleldien et al. (2024) — +500 Ma d’antériorité
                    </span>
                    <span className="font-mono text-amber-400 font-semibold">≥ 4,0 Ga</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 w-[82%]" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4">
                <p className="text-xs font-mono text-amber-400 mb-1.5">
                  PERSPECTIVES MULTI-TRACEURS
                </p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Coupler δ¹⁸O et U-Pb à la <strong className="text-white">tomographie par sonde atomique (APT)</strong>,
                  à la thermométrie <strong className="text-white">Ti-in-zircon</strong>, aux isotopes du{' '}
                  <strong className="text-white">Si et du Hf</strong>, et étendre l’enquête aux cratons
                  d’Acasta et de Nuvvuagittuq.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
