import React from 'react';
import { Flame, Droplets, Utensils, TrendingUp } from 'lucide-react';
import { ActiveAlerts } from './ActiveAlerts';
import { PanelShell } from './ui/PanelShell';
import type { AIRecommendation, AthleteProfile } from '../types';
import { formatMetricNumber, formatPercent } from '../utils/formatters';

interface NutritionHomeProps {
  selectedAthlete: AthleteProfile;
  aiRecommendations: AIRecommendation[];
  lang?: 'fa' | 'en';
  onApplyAIRecommendation: (recId: string) => void;
  onNavigateTab: (tab: import('../utils/formatters').AppTab) => void;
}

export const NutritionHome: React.FC<NutritionHomeProps> = ({
  selectedAthlete,
  aiRecommendations,
  lang = 'en',
  onApplyAIRecommendation,
  onNavigateTab,
}) => {
  const isFa = lang === 'fa';
  const calorieProgress = Math.round((selectedAthlete.caloriesLogged / selectedAthlete.caloriesTarget) * 100);
  const proteinProgress = Math.round((selectedAthlete.proteinLoggedG / selectedAthlete.proteinTargetG) * 100);
  const hydrationProgress = Math.round((selectedAthlete.hydrationOzLogged / selectedAthlete.hydrationOzTarget) * 100);

  return (
    <div className="space-y-6">
      <PanelShell
        title={isFa ? 'مدیریت تغذیه و پایبندی غذایی' : 'Nutrition Management & Adherence'}
        subtitle={isFa ? 'پیگیری کالری، درشت‌مغذی‌ها، آبرسانی و توصیه‌های هوشمند' : 'Track calories, macros, hydration, and smart recommendations'}
        actions={
          <button onClick={() => onNavigateTab('nutrition')} className="px-4 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black min-h-11">
            {isFa ? 'ورود به استودیو تغذیه' : 'Open nutrition studio'}
          </button>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5" />
                  {isFa ? 'کالری' : 'Calories'}
                </div>
                <div className="text-2xl font-black text-white mt-2">
                  {formatMetricNumber(selectedAthlete.caloriesLogged, { maximumFractionDigits: 0 })}
                </div>
                <p className="text-xs text-slate-300 mt-3">
                  {isFa ? 'از هدف' : 'of target'} {formatMetricNumber(selectedAthlete.caloriesTarget, { maximumFractionDigits: 0 })} kcal
                </p>
                <div className="mt-3 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${Math.min(calorieProgress, 100)}%` }} />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <Utensils className="w-3.5 h-3.5" />
                  {isFa ? 'پروتئین' : 'Protein'}
                </div>
                <div className="text-2xl font-black text-cyan-300 mt-2">{formatMetricNumber(selectedAthlete.proteinLoggedG)}g</div>
                <p className="text-xs text-slate-300 mt-3">
                  {isFa ? 'هدف' : 'Target'} {formatMetricNumber(selectedAthlete.proteinTargetG, { maximumFractionDigits: 0 })}g
                </p>
                <div className="mt-3 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-500 transition-all duration-300" style={{ width: `${Math.min(proteinProgress, 100)}%` }} />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <Droplets className="w-3.5 h-3.5" />
                  {isFa ? 'آبرسانی' : 'Hydration'}
                </div>
                <div className="text-2xl font-black text-blue-300 mt-2">{formatMetricNumber(selectedAthlete.hydrationOzLogged, { maximumFractionDigits: 0 })} oz</div>
                <p className="text-xs text-slate-300 mt-3">
                  {isFa ? 'از هدف' : 'of target'} {formatMetricNumber(selectedAthlete.hydrationOzTarget, { maximumFractionDigits: 0 })} oz
                </p>
                <div className="mt-3 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${Math.min(hydrationProgress, 100)}%` }} />
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5" />
                {isFa ? 'خلاصه پایبندی' : 'Adherence Summary'}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-black text-amber-300">{formatPercent(calorieProgress)}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mt-1">{isFa ? 'کالری' : 'Calories'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-cyan-300">{formatPercent(proteinProgress)}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mt-1">{isFa ? 'پروتئین' : 'Protein'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-blue-300">{formatPercent(hydrationProgress)}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mt-1">{isFa ? 'آب' : 'Water'}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-5">
            <ActiveAlerts alerts={aiRecommendations} onApplyAlert={onApplyAIRecommendation} lang={lang} />
          </div>
        </div>
      </PanelShell>
    </div>
  );
};

export default NutritionHome;
