import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Pause, Play, RotateCcw, X } from 'lucide-react';
import { SlideCanvas } from './components/SlideCanvas';
import { SLIDES } from './data/presentationData';

export default function App() {
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const [showNotes, setShowNotes] = useState<boolean>(false);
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
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      <main className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="w-full max-w-7xl">
          <SlideCanvas slide={currentSlide} isFullscreen />
        </div>

        {showNotes && (
          <div className="w-full max-w-7xl rounded-xl border border-slate-800 bg-slate-900/95 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-amber-400 font-semibold">SCRIPT ORAL</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-400">Durée conseillée : ~{currentSlide.durationSec} s</span>
              </div>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Fermer le script oral"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-200 leading-relaxed">
              {currentSlide.speakerScript}
            </p>
          </div>
        )}
      </main>

      <footer className="mt-4 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
          <span className="text-amber-400 font-semibold">
            {String(currentSlide.id).padStart(2, '0')} / 10
          </span>
          <span aria-hidden="true">·</span>
          <span className="hidden sm:inline text-slate-300">{currentSlide.shortTitle}</span>
          <span aria-hidden="true" className="hidden md:inline">
            ·
          </span>
          <div className="hidden md:flex items-center gap-1">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlideIdx(idx)}
                className={`w-6 h-6 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  idx === currentSlideIdx
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
                title={`${String(s.id).padStart(2, '0')} · ${s.shortTitle}`}
                aria-label={`Aller à la diapositive ${s.id}`}
              >
                {s.id}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Chrono */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 text-xs font-mono text-slate-300">
            <span>{formatTime(elapsedSec)}</span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="p-1 text-slate-300 hover:text-white"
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
              className="p-1 text-slate-400 hover:text-white"
              aria-label="Réinitialiser le chronomètre"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showNotes
                ? 'border-amber-500/70 bg-amber-500/15 text-amber-300'
                : 'border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Script oral</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentSlideIdx((i) => Math.max(0, i - 1))}
            disabled={currentSlideIdx === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Précédent</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
            disabled={currentSlideIdx === SLIDES.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Suivant</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
