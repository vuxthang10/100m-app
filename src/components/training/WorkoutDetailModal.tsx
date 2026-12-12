'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Edit3,
  Mountain,
  Route,
  X,
  ClipboardCheck,
} from 'lucide-react';
import {
  DayOfWeek,
  Workout,
  WorkoutCategory,
  WorkoutIntensity,
} from '@/types';
import { useBlazzie } from '@/context/BlazzieContext';
import { getDayIndex, MUSCLE_LABELS_VI } from '@/lib/scheduling-rules';

interface WorkoutDetailModalProps {
  workout: Workout;
  initialMode?: 'log' | 'swap';
  onClose: () => void;
}

const DAYS: Array<{ value: DayOfWeek; label: string }> = [
  { value: 'Mon', label: 'Thứ 2' },
  { value: 'Tue', label: 'Thứ 3' },
  { value: 'Wed', label: 'Thứ 4' },
  { value: 'Thu', label: 'Thứ 5' },
  { value: 'Fri', label: 'Thứ 6' },
  { value: 'Sat', label: 'Thứ 7' },
  { value: 'Sun', label: 'Chủ nhật' },
];

const CATEGORIES: WorkoutCategory[] = [
  'Trail Run',
  'Long Run',
  'Road Run',
  'Strength',
  'Recovery',
  'Rest',
];

export function WorkoutDetailModal({
  workout,
  initialMode = 'log',
  onClose,
}: WorkoutDetailModalProps) {
  const { plan, logWorkoutActual, swapWorkout, approveWorkout, dismissWorkout } =
    useBlazzie();

  const [mode, setMode] = useState<'log' | 'swap'>(initialMode);

  // Actual log form state
  const [actualKm, setActualKm] = useState<string>(
    String(workout.actualLog?.actualDistanceKm ?? workout.plannedDistanceKm)
  );
  const [actualElev, setActualElev] = useState<string>(
    String(workout.actualLog?.actualElevationGainM ?? workout.plannedElevationGainM)
  );
  const [actualMin, setActualMin] = useState<string>(
    String(workout.actualLog?.actualDurationMin ?? workout.plannedDurationMin)
  );
  const [rpe, setRpe] = useState<number>(workout.actualLog?.rpe ?? 6);
  const [notes, setNotes] = useState<string>(workout.actualLog?.notes ?? '');

  // Swap / edit form state
  const [editDay, setEditDay] = useState<DayOfWeek>(workout.dayOfWeek);
  const [editTitle, setEditTitle] = useState<string>(workout.title);
  const [editCategory, setEditCategory] = useState<WorkoutCategory>(workout.category);
  const [editIntensity, setEditIntensity] = useState<WorkoutIntensity>(workout.intensity);
  const [editKm, setEditKm] = useState<string>(String(workout.plannedDistanceKm));
  const [editElev, setEditElev] = useState<string>(String(workout.plannedElevationGainM));
  const [editMin, setEditMin] = useState<string>(String(workout.plannedDurationMin));

  // Real-time Hard Rule preview when editing/swapping
  const weekLongRuns = plan.workouts.filter(
    (w) =>
      w.weekNumber === workout.weekNumber &&
      w.id !== workout.id &&
      w.status !== 'Dismissed' &&
      (w.category === 'Long Run' || w.plannedDistanceKm >= 25)
  );
  const willBeHeavyLeg =
    editCategory === 'Strength' &&
    editIntensity === 'High' &&
    (workout.isHeavyLegStrength ||
      workout.targetMuscles.some((m) =>
        ['quads', 'hamstrings', 'glutes', 'calves'].includes(m)
      ));

  const hardRuleConflict =
    willBeHeavyLeg &&
    weekLongRuns.some((lr) => getDayIndex(editDay) === getDayIndex(lr.dayOfWeek) - 1);

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    logWorkoutActual(workout.id, {
      actualDistanceKm: Math.max(0, parseFloat(actualKm) || 0),
      actualElevationGainM: Math.max(0, parseInt(actualElev, 10) || 0),
      actualDurationMin: Math.max(0, parseInt(actualMin, 10) || 0),
      rpe,
      notes: notes.trim() || 'Hoàn thành đúng giáo án.',
      loggedAt: new Date().toISOString(),
      source: 'Manual',
    });
    onClose();
  };

  const handleSaveSwap = (e: React.FormEvent) => {
    e.preventDefault();
    swapWorkout(workout.id, {
      dayOfWeek: editDay,
      title: editTitle.trim() || workout.title,
      category: editCategory,
      intensity: editIntensity,
      plannedDistanceKm: Math.max(0, parseFloat(editKm) || 0),
      plannedElevationGainM: Math.max(0, parseInt(editElev, 10) || 0),
      plannedDurationMin: Math.max(0, parseInt(editMin, 10) || 0),
      isHeavyLegStrength: willBeHeavyLeg,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chi tiết và ghi nhận buổi tập"
      className="fixed inset-0 z-50 bg-[#14191F]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-white w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl border border-[#E2DFD6] shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#14191F] text-white px-5 py-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#FB923C]">
              <span>
                Tuần {workout.weekNumber} · {workout.dayOfWeek}
              </span>
              <span>•</span>
              <span>{workout.category}</span>
              <span>•</span>
              <span>{workout.status}</span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold leading-snug">{workout.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-5 pt-3 border-b border-[#ECEAE3] flex items-center gap-2 bg-[#F9F8F5]">
          <button
            type="button"
            onClick={() => setMode('log')}
            className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors inline-flex items-center gap-1.5 ${
              mode === 'log'
                ? 'border-[#EA580C] text-[#EA580C]'
                : 'border-transparent text-[#64748B] hover:text-[#14191F]'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Chi tiết & Log kết quả
          </button>
          <button
            type="button"
            onClick={() => setMode('swap')}
            className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors inline-flex items-center gap-1.5 ${
              mode === 'swap'
                ? 'border-[#EA580C] text-[#EA580C]'
                : 'border-transparent text-[#64748B] hover:text-[#14191F]'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            Đổi ngày / Chỉnh sửa (Swap)
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Workout Prescription Summary */}
          <div className="rounded-xl bg-[#F4F3EE] p-3.5 space-y-2 border border-[#E2DFD6]">
            <p className="text-sm text-[#14191F] leading-relaxed">{workout.description}</p>
            <p className="text-xs text-[#4B5563]">
              <strong className="text-[#14191F]">Coaching cue:</strong> {workout.coachingCue}
            </p>
            {workout.aiReason && (
              <p className="text-xs text-[#B45309] bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                <strong>Lý do AI đề xuất:</strong> {workout.aiReason}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {workout.targetMuscles.map((m) => (
                <span
                  key={m}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white border border-[#E2DFD6] text-[#334155]"
                >
                  {MUSCLE_LABELS_VI[m]}
                </span>
              ))}
            </div>
          </div>

          {/* Human-in-the-loop bar if still Suggested */}
          {workout.status === 'Suggested' && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-amber-900">
                <strong>Trạng thái Đề xuất (Human-in-the-loop):</strong> Duyệt, Đổi ngày hoặc
                Bỏ trước khi áp dụng chính thức.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    approveWorkout(workout.id);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Duyệt
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dismissWorkout(workout.id);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold"
                >
                  Bỏ bài này
                </button>
              </div>
            </div>
          )}

          {mode === 'log' ? (
            <form onSubmit={handleSaveLog} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563] flex items-center gap-1">
                    <Route className="w-3.5 h-3.5 text-[#EA580C]" />
                    Thực tế (km)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={actualKm}
                    onChange={(e) => setActualKm(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563] flex items-center gap-1">
                    <Mountain className="w-3.5 h-3.5 text-[#15803D]" />
                    Độ cao D+ (m)
                  </span>
                  <input
                    type="number"
                    step="10"
                    min="0"
                    value={actualElev}
                    onChange={(e) => setActualElev(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                    Thời gian (ph)
                  </span>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={actualMin}
                    onChange={(e) => setActualMin(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                  />
                </label>
              </div>

              {/* RPE Selector */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#4B5563] mb-1.5">
                  <span>Cảm nhận độ gắng sức (RPE 1–10)</span>
                  <span className="font-mono font-bold text-[#EA580C]">
                    RPE {rpe}/10{' '}
                    {rpe <= 3
                      ? '(Nhẹ)'
                      : rpe <= 6
                      ? '(Vừa)'
                      : rpe <= 8
                      ? '(Nặng)'
                      : '(Rất nặng)'}
                  </span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setRpe(val)}
                      className={`py-2 rounded-lg text-xs font-mono font-bold transition-colors ${
                        rpe === val
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-[#F4F3EE] text-[#4B5563] hover:bg-[#E2DFD6]'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-[#4B5563]">
                  Ghi chú cảm giác cơ thể / Dinh dưỡng / Giày & Gậy
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="VD: Cơ đùi ổn định khi đổ dốc, nạp 65g carb/h không đau bụng..."
                  className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                />
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-[#E2DFD6] text-xs font-bold text-[#4B5563] hover:bg-[#F4F3EE]"
                >
                  Đóng
                </button>
                <button
                  id="btn-save-workout-log"
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors"
                >
                  Lưu kết quả & Cập nhật Dashboard
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSaveSwap} className="space-y-4">
              {hardRuleConflict && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-start gap-2.5 text-xs text-red-800">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Vi phạm Hard Rule:</strong> Không xếp bài tập chân nặng ngay
                    trước ngày Long Run! Hãy chọn Thứ 3, Thứ 4 hoặc Thứ 5.
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">Chuyển sang ngày</span>
                  <select
                    value={editDay}
                    onChange={(e) => setEditDay(e.target.value as DayOfWeek)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-semibold text-[#14191F] bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    {DAYS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label} ({d.value})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">Loại bài tập</span>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as WorkoutCategory)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-semibold text-[#14191F] bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-[#4B5563]">Tên buổi tập</span>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-semibold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                />
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">Kế hoạch (km)</span>
                  <input
                    type="number"
                    step="0.5"
                    value={editKm}
                    onChange={(e) => setEditKm(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">D+ (m)</span>
                  <input
                    type="number"
                    step="50"
                    value={editElev}
                    onChange={(e) => setEditElev(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">Thời lượng (ph)</span>
                  <input
                    type="number"
                    step="5"
                    value={editMin}
                    onChange={(e) => setEditMin(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-mono font-bold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-[#4B5563]">Độ nặng</span>
                  <select
                    value={editIntensity}
                    onChange={(e) => setEditIntensity(e.target.value as WorkoutIntensity)}
                    className="mt-1 w-full rounded-xl border border-[#C9C5B9] px-3 py-2 text-sm font-semibold bg-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-[#E2DFD6] text-xs font-bold text-[#4B5563]"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#14191F] hover:bg-[#262F39] text-white text-xs font-bold transition-colors"
                >
                  Lưu thay đổi & Duyệt buổi tập
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
