import React, { useState } from 'react';
import type { AthleteProfile, WorkoutProgram } from '../types';
import {
  Dumbbell,
  TrendingUp,
  CheckCircle2,
  Flame,
  Droplets,
  HeartPulse,
  Scale,
  Ruler,
} from 'lucide-react';

interface AthleteHomeProps {
  athlete: AthleteProfile;
  program: WorkoutProgram;
  onUpdateAthlete: (athlete: AthleteProfile) => void;
  onUpdateProgram: (program: WorkoutProgram) => void;
  lang?: 'en' | 'fa';
}

type BodyMeasurements = {
  weightKg: number;
  neckCm: number;
  chestCm: number;
  waistCm: number;
  hipsCm: number;
  thighsCm: number;
  armsCm: number;
};

export const AthleteHome: React.FC<AthleteHomeProps> = ({
  athlete,
  program,
  onUpdateAthlete,
  onUpdateProgram,
  lang = 'fa',
}) => {
  const isFa = lang === 'fa';
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [measurements, setMeasurements] = useState<BodyMeasurements>({
    weightKg: athlete.weightKg,
    neckCm: athlete.circumferences?.neck || 0,
    chestCm: athlete.circumferences?.chest || 0,
    waistCm: athlete.circumferences?.waist || 0,
    hipsCm: athlete.circumferences?.hips || 0,
    thighsCm: athlete.circumferences?.thighs || 0,
    armsCm: athlete.circumferences?.arms || 0,
  });

  // Calculate workout progress
  const totalSets = program.days.reduce(
    (acc, day) => acc + day.exercises.reduce((exAcc, ex) => exAcc + ex.sets.length, 0),
    0
  );
  const completedSets = program.days.reduce(
    (acc, day) =>
      acc + day.exercises.reduce((exAcc, ex) => exAcc + ex.sets.filter((s) => s.completed).length, 0),
    0
  );
  const progressPercent = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  const handleSaveMeasurements = () => {
    const updated: AthleteProfile = {
      ...athlete,
      weightKg: measurements.weightKg,
      circumferences: {
        ...athlete.circumferences,
        neck: measurements.neckCm,
        chest: measurements.chestCm,
        waist: measurements.waistCm,
        hips: measurements.hipsCm,
        thighs: measurements.thighsCm,
        arms: measurements.armsCm,
      },
    };
    onUpdateAthlete(updated);
    setShowMeasurements(false);
  };

  const handleToggleSet = (dayIndex: number, exerciseIndex: number, setIndex: number) => {
    const updatedProgram: WorkoutProgram = {
      ...program,
      days: program.days.map((day, di) =>
        di === dayIndex
          ? {
              ...day,
              exercises: day.exercises.map((ex, ei) =>
                ei === exerciseIndex
                  ? {
                      ...ex,
                      sets: ex.sets.map((set, si) =>
                        si === setIndex ? { ...set, completed: !set.completed } : set
                      ),
                    }
                  : ex
              ),
            }
          : day
      ),
    };
    onUpdateProgram(updatedProgram);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={athlete.avatar} alt={athlete.name} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <h1 className="text-lg font-black text-white">{athlete.name}</h1>
            <p className="text-xs text-slate-400">{athlete.goal}</p>
          </div>
        </div>
        <button
          onClick={() => setShowMeasurements(!showMeasurements)}
          className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
        >
          <Scale className="w-5 h-5" />
        </button>
      </div>

      {/* Body Measurements Input Modal */}
      {showMeasurements && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Ruler className="w-4 h-4 text-cyan-400" />
            {isFa ? 'ثبت اندازه‌های بدن' : 'Log Body Measurements'}
          </h3>
          
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'وزن (kg)' : 'Weight (kg)'}</label>
              <input
                type="number"
                value={measurements.weightKg}
                onChange={(e) => setMeasurements({ ...measurements, weightKg: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور گردن (cm)' : 'Neck (cm)'}</label>
              <input
                type="number"
                value={measurements.neckCm}
                onChange={(e) => setMeasurements({ ...measurements, neckCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور سینه (cm)' : 'Chest (cm)'}</label>
              <input
                type="number"
                value={measurements.chestCm}
                onChange={(e) => setMeasurements({ ...measurements, chestCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور کمر (cm)' : 'Waist (cm)'}</label>
              <input
                type="number"
                value={measurements.waistCm}
                onChange={(e) => setMeasurements({ ...measurements, waistCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور باسن (cm)' : 'Hips (cm)'}</label>
              <input
                type="number"
                value={measurements.hipsCm}
                onChange={(e) => setMeasurements({ ...measurements, hipsCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور ران (cm)' : 'Thigh (cm)'}</label>
              <input
                type="number"
                value={measurements.thighsCm}
                onChange={(e) => setMeasurements({ ...measurements, thighsCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">{isFa ? 'دور بازو (cm)' : 'Arm (cm)'}</label>
              <input
                type="number"
                value={measurements.armsCm}
                onChange={(e) => setMeasurements({ ...measurements, armsCm: Number(e.target.value) })}
                className="w-full mt-1 p-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleSaveMeasurements}
              className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-sm font-bold"
            >
              {isFa ? 'ذخیره' : 'Save'}
            </button>
            <button
              onClick={() => setShowMeasurements(false)}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-bold"
            >
              {isFa ? 'لغو' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Main KPI Cards */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <div className="flex items-center gap-1 text-emerald-300 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div className="text-2xl font-black text-white">{progressPercent}%</div>
          <div className="text-[10px] text-emerald-200/70">{isFa ? 'پیشرفت تمرین' : 'Workout Progress'}</div>
        </div>
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-3">
          <div className="flex items-center gap-1 text-cyan-300 mb-1">
            <HeartPulse className="w-3.5 h-3.5" />
          </div>
          <div className="text-2xl font-black text-white">{athlete.wearableSync.recoveryScore}%</div>
          <div className="text-[10px] text-cyan-200/70">{isFa ? 'ریکاوری' : 'Recovery'}</div>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="flex items-center gap-1 text-amber-300 mb-1">
            <Flame className="w-3.5 h-3.5" />
          </div>
          <div className="text-2xl font-black text-white">{Math.round((athlete.caloriesLogged / athlete.caloriesTarget) * 100)}%</div>
          <div className="text-[10px] text-amber-200/70">{isFa ? 'تغذیه' : 'Nutrition'}</div>
        </div>
        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-3">
          <div className="flex items-center gap-1 text-blue-300 mb-1">
            <Droplets className="w-3.5 h-3.5" />
          </div>
          <div className="text-2xl font-black text-white">{athlete.hydrationOzLogged}/{athlete.hydrationOzTarget}</div>
          <div className="text-[10px] text-blue-200/70">{isFa ? 'آب (oz)' : 'Hydration'}</div>
        </div>
      </div>

      {/* Today's Workout */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-cyan-400" />
            {isFa ? 'تمرین امروز' : "Today's Workout"}
          </h3>
          <span className="text-xs text-slate-400">{completedSets}/{totalSets} {isFa ? 'ست' : 'sets'}</span>
        </div>
        
        {program.days.slice(0, 1).map((day, dayIdx) => (
          <div key={dayIdx} className="space-y-2">
            <div className="text-xs text-slate-400">{day.focus}</div>
            {day.exercises.slice(0, 3).map((exercise, exIdx) => (
              <div key={exIdx} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-sm font-bold text-white">{exercise.exerciseName}</div>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {exercise.sets.slice(0, 4).map((set, setIdx) => (
                    <button
                      key={setIdx}
                      onClick={() => handleToggleSet(dayIdx, exIdx, setIdx)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                        set.completed
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      Set {set.setNumber}: {set.reps}×{set.weightKg}kg
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          {isFa ? 'آمار کلیدی' : 'Key Stats'}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-2 rounded-xl bg-slate-950">
            <div className="text-lg font-black text-white">{athlete.weightKg}</div>
            <div className="text-[10px] text-slate-400">{isFa ? 'کیلوگرم' : 'kg'}</div>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-950">
            <div className="text-lg font-black text-white">{athlete.bodyFatPercent}%</div>
            <div className="text-[10px] text-slate-400">{isFa ? 'چربی بدن' : 'Body Fat'}</div>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-950">
            <div className="text-lg font-black text-white">{athlete.activeStreakDays}</div>
            <div className="text-[10px] text-slate-400">{isFa ? 'روز متوالی' : 'Day Streak'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
