import React, { useMemo, useState } from 'react';
import type { AthleteProfile, AIRecommendation } from '../types';
import type { AppTab } from '../utils/formatters';
import {
  Users,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Dumbbell,
  Flame,
  HeartPulse,
  ChevronRight,
  Plus,
} from 'lucide-react';

interface CoachHomeProps {
  athletes: AthleteProfile[];
  selectedAthlete: AthleteProfile;
  onSelectAthlete: (athlete: AthleteProfile) => void;
  aiRecommendations: AIRecommendation[];
  onApplyAIRecommendation: (recId: string) => void;
  onNavigateTab: (tab: AppTab) => void;
  onAddAthlete: (payload: { name: string; goal: string; affiliatedGym: string; previousCoach: string }) => void;
  onAssignQuickPlan: (templateId: 'strength' | 'conditioning' | 'mobility') => void;
  lang?: 'en' | 'fa';
}

type AddAthleteForm = {
  name: string;
  goal: string;
  affiliatedGym: string;
  previousCoach: string;
};

export const CoachHome: React.FC<CoachHomeProps> = ({
  athletes,
  selectedAthlete,
  onSelectAthlete,
  aiRecommendations,
  onApplyAIRecommendation,
  onNavigateTab,
  onAddAthlete,
  onAssignQuickPlan,
  lang = 'fa',
}) => {
  const isFa = lang === 'fa';
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAthlete, setNewAthlete] = useState<AddAthleteForm>({
    name: '',
    goal: '',
    affiliatedGym: '',
    previousCoach: '',
  });

  // Key KPIs for coaches
  const totalAthletes = athletes.length;
  const atRiskAthletes = athletes.filter((a) => a.riskScore === 'High' || a.riskScore === 'Critical').length;
  const avgCompliance = Math.round(athletes.reduce((acc, a) => acc + a.workoutCompliancePercent, 0) / Math.max(athletes.length, 1));
  const avgRecovery = Math.round(athletes.reduce((acc, a) => acc + a.wearableSync.recoveryScore, 0) / Math.max(athletes.length, 1));
  const urgentAlerts = aiRecommendations.filter((r) => !r.applied).length;

  // Athletes needing attention (sorted by urgency)
  const needsAttention = useMemo(() => {
    return [...athletes]
      .filter((a) => a.riskScore === 'High' || a.riskScore === 'Critical' || a.workoutCompliancePercent < 60)
      .sort((a, b) => {
        const riskOrder = { Critical: 0, High: 1, Moderate: 2, Low: 3 };
        return riskOrder[a.riskScore as keyof typeof riskOrder] - riskOrder[b.riskScore as keyof typeof riskOrder];
      })
      .slice(0, 5);
  }, [athletes]);

  // Today's completed workouts
  const todayCompleted = athletes.filter((a) => a.activeStreakDays > 0).length;

  const handleAddAthleteSubmit = () => {
    if (!newAthlete.name.trim()) return;
    onAddAthlete(newAthlete);
    setNewAthlete({ name: '', goal: '', affiliatedGym: '', previousCoach: '' });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white">
            {isFa ? 'داشبورد مربی' : 'Coach Dashboard'}
          </h1>
          <p className="text-xs text-slate-400">
            {isFa ? 'مدیریت تیم و پیگیری پیشرفت' : 'Team management & progress tracking'}
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Add Athlete Form */}
      {showAddForm && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
          <h3 className="text-sm font-bold text-white">{isFa ? 'افزودن ورزشکار جدید' : 'Add New Athlete'}</h3>
          <input
            type="text"
            placeholder={isFa ? 'نام ورزشکار' : 'Athlete name'}
            value={newAthlete.name}
            onChange={(e) => setNewAthlete({ ...newAthlete, name: e.target.value })}
            className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder={isFa ? 'هدف اصلی' : 'Primary goal'}
            value={newAthlete.goal}
            onChange={(e) => setNewAthlete({ ...newAthlete, goal: e.target.value })}
            className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder={isFa ? 'باشگاه' : 'Gym'}
            value={newAthlete.affiliatedGym}
            onChange={(e) => setNewAthlete({ ...newAthlete, affiliatedGym: e.target.value })}
            className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder={isFa ? 'مربی قبلی' : 'Previous coach'}
            value={newAthlete.previousCoach}
            onChange={(e) => setNewAthlete({ ...newAthlete, previousCoach: e.target.value })}
            className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:border-cyan-500 focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddAthleteSubmit}
              className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-sm font-bold"
            >
              {isFa ? 'ثبت' : 'Save'}
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-bold"
            >
              {isFa ? 'لغو' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Main KPI Cards - 3 Key Metrics */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="flex items-center gap-1 text-amber-300 mb-1">
            <AlertTriangle className="w-3.5 h-3.5" />
          </div>
          <div className="text-lg font-black text-white">{atRiskAthletes}</div>
          <div className="text-[10px] text-amber-200/70 leading-tight">
            {isFa ? 'نیاز به توجه' : 'Need Attention'}
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <div className="flex items-center gap-1 text-emerald-300 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div className="text-lg font-black text-white">{todayCompleted}</div>
          <div className="text-[10px] text-emerald-200/70 leading-tight">
            {isFa ? 'تمرین امروز' : "Today's Workouts"}
          </div>
        </div>
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-3">
          <div className="flex items-center gap-1 text-cyan-300 mb-1">
            <HeartPulse className="w-3.5 h-3.5" />
          </div>
          <div className="text-lg font-black text-white">{avgRecovery}%</div>
          <div className="text-[10px] text-cyan-200/70 leading-tight">
            {isFa ? 'آمادگی تیم' : 'Team Readiness'}
          </div>
        </div>
      </div>

      {/* Secondary KPIs Row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <Users className="w-3.5 h-3.5" />
            {isFa ? 'کل ورزشکاران' : 'Total Athletes'}
          </div>
          <div className="text-2xl font-black text-white mt-1">{totalAthletes}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs">
            <Activity className="w-3.5 h-3.5" />
            {isFa ? 'میانگین پایبندی' : 'Avg Compliance'}
          </div>
          <div className="text-2xl font-black text-white mt-1">{avgCompliance}%</div>
        </div>
      </div>

      {/* Athletes Needing Attention */}
      {needsAttention.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              {isFa ? 'ورزشکاران نیازمند توجه' : 'Athletes Needing Attention'}
            </h3>
            <span className="text-xs text-amber-400">{needsAttention.length}</span>
          </div>
          <div className="space-y-2">
            {needsAttention.map((athlete) => (
              <button
                key={athlete.id}
                onClick={() => {
                  onSelectAthlete(athlete);
                  onNavigateTab('athletes');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={athlete.avatar} alt={athlete.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="text-left">
                    <div className="text-sm font-bold text-white">{athlete.name}</div>
                    <div className="text-xs text-slate-400">{athlete.goal}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                      athlete.riskScore === 'Critical'
                        ? 'bg-rose-500/20 text-rose-300'
                        : athlete.riskScore === 'High'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {athlete.riskScore}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="text-sm font-bold text-white mb-3">{isFa ? 'اقدامات سریع' : 'Quick Actions'}</h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => onAssignQuickPlan('strength')}
            className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-colors text-center"
          >
            <Dumbbell className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
            <div className="text-[10px] text-slate-300">{isFa ? 'قدرت' : 'Strength'}</div>
          </button>
          <button
            onClick={() => onAssignQuickPlan('conditioning')}
            className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-colors text-center"
          >
            <Flame className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <div className="text-[10px] text-slate-300">{isFa ? 'کاردیو' : 'Cardio'}</div>
          </button>
          <button
            onClick={() => onAssignQuickPlan('mobility')}
            className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors text-center"
          >
            <Activity className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <div className="text-[10px] text-slate-300">{isFa ? 'انعطاف' : 'Mobility'}</div>
          </button>
        </div>
      </div>

      {/* Urgent AI Alerts */}
      {urgentAlerts > 0 && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-bold text-white">{isFa ? 'هشدارهای فوری' : 'Urgent Alerts'}</h3>
            <span className="text-xs text-rose-400">({urgentAlerts})</span>
          </div>
          <div className="space-y-2">
            {aiRecommendations
              .filter((r) => !r.applied)
              .slice(0, 3)
              .map((rec) => (
                <div key={rec.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-sm font-bold text-white">{rec.athleteName}</div>
                  <div className="text-xs text-slate-400 mt-1">{rec.suggestedAction}</div>
                  <button
                    onClick={() => onApplyAIRecommendation(rec.id)}
                    className="mt-2 text-xs text-cyan-400 font-bold hover:text-cyan-300"
                  >
                    {isFa ? '✓ ثبت اقدام' : '✓ Mark Done'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
