import React from 'react';
import {
  FractionationTempChart,
  HadeanCrossSectionDiagram,
  MonteCarloMixingChart,
  OxygenAgeScatterChart,
} from './ScientificCharts';

export const InteractiveLabView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-amber-700">
            ATELIER QUANTITATIF · GAMALELDIEN ET AL. (2024)
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Modèles isotopiques &amp; simulations interactives
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Explorez les quatre supports graphiques et thermodynamiques clés de la soutenance :
            distribution LG-SIMS, courbe de fractionnement thermique, mélange de Monte-Carlo et
            modèle géodynamique hadéen.
          </p>
        </div>
        <div className="text-right text-xs font-mono text-slate-500">
          <p>n = 1 052 analyses validées</p>
          <p>Jack Hills · 21JH-A01 &amp; 21JH-B01</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7">
          <OxygenAgeScatterChart darkTheme={false} />
        </div>
        <div className="xl:col-span-5">
          <FractionationTempChart darkTheme={false} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-6">
          <MonteCarloMixingChart darkTheme={false} />
        </div>
        <div className="xl:col-span-6">
          <HadeanCrossSectionDiagram darkTheme={false} />
        </div>
      </div>
    </div>
  );
};
