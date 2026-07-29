import React from 'react';
import { HeartPulse, ShieldAlert, Activity } from 'lucide-react';
import { ActiveAlerts } from './ActiveAlerts';
import { PanelShell } from './ui/PanelShell';
import type { AIRecommendation, AthleteProfile } from '../types';
import { formatMetricNumber } from '../utils/formatters';

interface MedicalHomeProps {
  selectedAthlete: AthleteProfile;
  aiRecommendations: AIRecommendation[];
  lang?: 'fa' | 'en';
  onApplyAIRecommendation: (recId: string) => void;
  onNavigateTab: (tab: import('../utils/formatters').AppTab) => void;
}

export const MedicalHome: React.FC<MedicalHomeProps> = ({
  selectedAthlete,
  aiRecommendations,
  lang = 'en',
  onApplyAIRecommendation,
  onNavigateTab,
}) => {
  const isFa = lang === 'fa';
  const flaggedMarkers = selectedAthlete.labResults.flaggedMarkers.length;

  return (
    <div className="space-y-6">
      <PanelShell
        title={isFa ? 'پایش پزشکی و ارزیابی ریسک' : 'Medical Monitoring & Risk Assessment'}
        subtitle={isFa ? 'نمای جامع برای تصمیم‌گیری مبتنی بر داده‌های سلامت ورزشکار' : 'Comprehensive view for data-driven health decisions'}
        actions={
          <button onClick={() => onNavigateTab('biometrics')} className="px-4 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black min-h-11">
            {isFa ? 'ورود به ماژول پزشکی' : 'Open medical suite'}
          </button>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-5">
            <ActiveAlerts alerts={aiRecommendations} onApplyAlert={onApplyAIRecommendation} lang={lang} />
          </div>
          <div className="xl:col-span-7 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {isFa ? 'ریسک فعال' : 'Active Risk'}
                </div>
                <div className="text-3xl font-black text-rose-300 mt-2">{selectedAthlete.riskScore}</div>
                <p className="text-xs text-slate-300 mt-3">{selectedAthlete.riskReason ?? (isFa ? 'بدون هشدار حاد' : 'No acute alert')}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <HeartPulse className="w-3.5 h-3.5" />
                  HRV
                </div>
                <div className="text-3xl font-black text-cyan-300 mt-2">{formatMetricNumber(selectedAthlete.wearableSync.hrvMs, { maximumFractionDigits: 0 })} ms</div>
                <p className="text-xs text-slate-300 mt-3">{isFa ? 'آخرین همگام‌سازی:' : 'Last sync:'} {selectedAthlete.wearableSync.lastSynced}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5" />
                  ACWR
                </div>
                <div className="text-3xl font-black text-amber-300 mt-2">{formatMetricNumber(selectedAthlete.wearableSync.acwrRatio, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <p className="text-xs text-slate-300 mt-3">{isFa ? 'نسبت بار تمرینی' : 'Workload ratio'}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-300 font-bold mb-3">
                {isFa ? 'شاخص‌های آزمایشگاهی علامت‌گذاری‌شده' : 'Flagged Lab Markers'}
              </div>
              {flaggedMarkers > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedAthlete.labResults.flaggedMarkers.map((marker, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                      {marker}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">{isFa ? 'همه شاخص‌ها در محدوده نرمال' : 'All markers within normal range'}</p>
              )}
            </div>
          </div>
        </div>
      </PanelShell>
    </div>
  );
};

export default MedicalHome;
