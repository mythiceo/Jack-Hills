import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { InteractiveLabView } from './components/InteractiveLabView';
import { SlideCanvas } from './components/SlideCanvas';
import { PRESENTATION_META, SLIDES } from './data/presentationData';

type AppTab = 'slides' | 'lab';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('slides');
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [isPresenting, setIsPresenting] = useState<boolean>(false);

  // Rehearsal timer (seconds)
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const currentSlide = SLIDES[currentSlideIdx];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (activeTab !== 'slides' && !isPresenting) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape' && isPresenting) {
        setIsPresenting(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, isPresenting]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Fullscreen Presentation Mode
  if (isPresenting) {
    return (
      <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-7xl">
            <SlideCanvas slide={currentSlide} isFullscreen />
          </div>
        </div>

        <div className="mt-4 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <span className="text-amber-400 font-semibold">
              {String(currentSlide.id).padStart(2, '0')} / 10
            </span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline text-slate-300">{currentSlide.shortTitle}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Chrono : {formatTime(elapsedSec)}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentSlideIdx((i) => Math.max(0, i - 1))}
              disabled={currentSlideIdx === 0}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
              disabled={currentSlideIdx === SLIDES.length - 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>Suivant</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPresenting(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Quitter</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('slides')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Zircon 4,0 Ga
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            className="flex items-center gap-5 sm:gap-7 text-sm font-medium overflow-x-auto"
            aria-label="Navigation principale"
          >
            {(
              [
                ['slides', 'Diaporama'],
                ['lab', 'Modèles'],
              ] as const
            ).map(([tabId, label]) => {
              const isActive = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setActiveTab(tabId)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-amber-500 text-slate-950 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('slides');
                setIsPresenting(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mode présentation</span>
              <span className="sm:hidden">Présenter</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'slides' && (
          <div className="space-y-5">
            {/* Workspace Sub-Toolbar (below header) */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-mono font-semibold text-slate-900">
                  Diapositive {String(currentSlide.id).padStart(2, '0')} / 10
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-600 font-medium">{currentSlide.axeLabel}</span>
                <span aria-hidden="true" className="hidden md:inline text-slate-300">
                  ·
                </span>
                <span className="hidden md:inline text-slate-500">
                  {PRESENTATION_META.presenter} ({PRESENTATION_META.program})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Rehearsal Timer */}
                <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono text-slate-700">
                  <span>{formatTime(elapsedSec)}</span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="p-1 text-slate-700 hover:text-slate-950"
                    title={timerRunning ? 'Mettre en pause' : 'Démarrer le chronomètre'}
                    aria-label={timerRunning ? 'Mettre en pause' : 'Démarrer le chronomètre'}
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setElapsedSec(0);
                    }}
                    className="p-1 text-slate-500 hover:text-slate-900"
                    title="Réinitialiser le chronomètre"
                    aria-label="Réinitialiser le chronomètre"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Toggle Speaker Notes */}
                <button
                  type="button"
                  onClick={() => setShowNotes((n) => !n)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    showNotes
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {showNotes ? 'Script oral : Visible' : 'Script oral : Masqué'}
                </button>

                {/* Prev / Next Controls */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setCurrentSlideIdx((i) => Math.max(0, i - 1))}
                    disabled={currentSlideIdx === 0}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    aria-label="Diapositive précédente"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
                    disabled={currentSlideIdx === SLIDES.length - 1}
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                    aria-label="Diapositive suivante"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Main Slide + Optional Speaker Notes Split */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              <div className={showNotes ? 'xl:col-span-9' : 'xl:col-span-12'}>
                <SlideCanvas slide={currentSlide} />
              </div>

              {showNotes && (
                <aside className="xl:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-mono text-amber-700">SCRIPT ORAL</p>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Notes de l’orateur
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      ~{currentSlide.durationSec} s
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentSlide.speakerScript}
                  </p>

                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-[11px] font-mono text-slate-500">DIRECTION VISUELLE</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {currentSlide.visualHint}
                    </p>
                  </div>
                </aside>
              )}
            </div>

            {/* Slide Deck Strip Navigator */}
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
                {SLIDES.map((s, idx) => {
                  const active = idx === currentSlideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrentSlideIdx(idx)}
                      className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                        active
                          ? 'border-amber-500 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`font-mono text-[11px] font-semibold ${
                          active ? 'text-amber-400' : 'text-slate-500'
                        }`}
                      >
                        {String(s.id).padStart(2, '0')}
                      </div>
                      <div className="mt-0.5 text-xs font-medium truncate">{s.shortTitle}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'lab' && <InteractiveLabView />}
      </main>

      {/* Quiet Academic Footer */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            {PRESENTATION_META.presenter} · {PRESENTATION_META.program}
          </span>
          <span className="font-mono">
            Source : Gamaleldien et al. (2024), Nature Geoscience · DOI {PRESENTATION_META.doi}
          </span>
        </div>
      </footer>
    </div>
  );
}
