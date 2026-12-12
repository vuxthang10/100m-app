'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarRange,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  Link2,
  Mountain,
  PersonStanding,
  Route,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useBlazzie } from '@/context/BlazzieContext';
import { DayOfWeek, Workout } from '@/types';
import { isHeavyLegWorkout, MUSCLE_LABELS_VI } from '@/lib/scheduling-rules';
import { WorkoutDetailModal } from './WorkoutDetailModal';
import { ExternalWorkoutModal } from './ExternalWorkoutModal';
import { AnatomyMapPanel } from './AnatomyMapPanel';

const DAY_META: Array<{ key: DayOfWeek; label: string }> = [
  { key: 'Mon', label: 'Thứ 2' },
  { key: 'Tue', label: 'Thứ 3' },
  { key: 'Wed', label: 'Thứ 4' },
  { key: 'Thu', label: 'Thứ 5' },
  { key: 'Fri', label: 'Thứ 6 (Hôm nay)' },
  { key: 'Sat', label: 'Thứ 7' },
  { key: 'Sun', label: 'Chủ nhật' },
];

const CATEGORY_BADGE: Record<Workout['category'], string> = {
  'Trail Run': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Long Run': 'bg-orange-50 text-[#C2410C] border-orange-200',
  'Road Run': 'bg-sky-50 text-sky-800 border-sky-200',
  Strength: 'bg-stone-100 text-stone-800 border-stone-300',
  Recovery: 'bg-teal-50 text-teal-800 border-teal-200',
  Rest: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function TrainingView() {
  const {
    plan,
    targetRace,
    selectedWeek,
    setSelectedWeek,
    activeWorkoutId,
    setActiveWorkoutId,
    approveWorkout,
    dismissWorkout,
    autoResolveHeavyLegConflict,
    applyInjuryDeload,
    violations,
  } = useBlazzie();

  const [sectionView, setSectionView] = useState<'calendar' | 'anatomy'>('calendar');
  const [modalInitialMode, setModalInitialMode] = useState<'log' | 'swap'>('log');
  const [showExternalImporter, setShowExternalImporter] = useState(false);

  const weekWorkouts = useMemo(
    () =>
      plan.workouts.filter(
        (w) => w.weekNumber === selectedWeek && w.status !== 'Dismissed'
      ),
    [plan.workouts, selectedWeek]
  );

  const activeWorkout = useMemo(
    () => plan.workouts.find((w) => w.id === activeWorkoutId) ?? null,
    [plan.workouts, activeWorkoutId]
  );

  const weekTotals = useMemo(() => {
    const plannedKm = weekWorkouts.reduce((s, w) => s + w.plannedDistanceKm, 0);
    const actualKm = weekWorkouts.reduce(
      (s, w) => s + (w.actualLog?.actualDistanceKm ?? 0),
      0
    );
    const plannedElev = weekWorkouts.reduce((s, w) => s + w.plannedElevationGainM, 0);
    const actualElev = weekWorkouts.reduce(
      (s, w) => s + (w.actualLog?.actualElevationGainM ?? 0),
      0
    );
    const suggestedCount = weekWorkouts.filter((w) => w.status === 'Suggested').length;
    return {
      plannedKm: Number(plannedKm.toFixed(1)),
      actualKm: Number(actualKm.toFixed(1)),
      plannedElev,
      actualElev,
      suggestedCount,
    };
  }, [weekWorkouts]);

  const affectedWorkoutIds = useMemo(() => {
    const set = new Set<string>();
    for (const v of violations) {
      if (v.severity === 'critical' && v.affectedWorkoutIds) {
        v.affectedWorkoutIds.forEach((id) => set.add(id));
      }
    }
    return set;
  }, [violations]);

  const openModal = (workoutId: string, mode: 'log' | 'swap') => {
    setModalInitialMode(mode);
    setActiveWorkoutId(workoutId);
  };

  return (
    <div className="space-y-5">
      {/* ================= HEADER & VIEW SWITCH ================= */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#EA580C] font-bold">
            Training · Hôm nay tập gì?
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14191F] mt-1">
            Giáo án chuẩn bị {targetRace.shortName}
          </h1>
          <p className="text-sm text-[#4B5563] mt-1">
            AI đề xuất theo giải mục tiêu — Bạn luôn nắm quyền{' '}
            <strong className="text-[#14191F]">Duyệt / Đổi / Bỏ</strong> trước khi áp dụng.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-white p-1 border border-[#E2DFD6] shadow-xs">
            <button
              id="btn-training-calendar-tab"
              type="button"
              onClick={() => setSectionView('calendar')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                sectionView === 'calendar'
                  ? 'bg-[#14191F] text-white'
                  : 'text-[#4B5563] hover:text-[#14191F]'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              Lịch tuần
            </button>
            <button
              id="btn-training-anatomy-tab"
              type="button"
              onClick={() => setSectionView('anatomy')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                sectionView === 'anatomy'
                  ? 'bg-[#14191F] text-white'
                  : 'text-[#4B5563] hover:text-[#14191F]'
              }`}
            >
              <PersonStanding className="w-3.5 h-3.5" />
              Sơ đồ Anatomy
            </button>
          </div>

          <button
            id="btn-open-external-importer"
            type="button"
            onClick={() => setShowExternalImporter(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors shadow-xs"
          >
            <Link2 className="w-3.5 h-3.5" />
            Nhập bài từ bên ngoài
          </button>
        </div>
      </header>

      {sectionView === 'anatomy' ? (
        <AnatomyMapPanel />
      ) : (
        <>
          {/* ================= WEEK SELECTOR + TELEMETRY SUMMARY ================= */}
          <section className="bg-white rounded-2xl border border-[#E2DFD6] p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {[10, 11].map((wk) => {
                  const weekMeta = plan.weeklyHistory.find((h) => h.weekNumber === wk);
                  const active = selectedWeek === wk;
                  return (
                    <button
                      key={wk}
                      type="button"
                      onClick={() => setSelectedWeek(wk)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border ${
                        active
                          ? 'bg-[#14191F] text-white border-[#14191F]'
                          : 'bg-[#F4F3EE] text-[#4B5563] border-[#E2DFD6] hover:bg-[#E2DFD6]'
                      }`}
                    >
                      Tuần {wk} · {weekMeta?.phase ?? 'Build'}
                      {wk === plan.currentWeekNumber ? ' (Hiện tại)' : ''}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <div>
                  <span className="text-[#64748B]">Volume tuần: </span>
                  <strong className="text-[#14191F] tabular-nums">
                    {weekTotals.actualKm} / {weekTotals.plannedKm} km
                  </strong>
                </div>
                <div>
                  <span className="text-[#64748B]">D+ tuần: </span>
                  <strong className="text-[#15803D] tabular-nums">
                    {weekTotals.actualElev.toLocaleString()} /{' '}
                    {weekTotals.plannedElev.toLocaleString()} m
                  </strong>
                </div>
                {weekTotals.suggestedCount > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold">
                    {weekTotals.suggestedCount} buổi chờ bạn duyệt
                  </span>
                )}
              </div>
            </div>

            {/* AI Scheduling Constraints Guardrail Bar */}
            <div className="pt-3 border-t border-[#ECEAE3] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#14191F] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Kiểm tra Luật xếp giáo án AI (Volume Cap ≤10% · Hard Rule · Deload · Nhóm cơ)
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {violations.length === 0
                    ? 'Tất cả quy tắc đạt chuẩn'
                    : `${violations.length} mục cần lưu ý`}
                </span>
              </div>

              {violations.length === 0 ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Lịch tuần {selectedWeek} tuân thủ đầy đủ Hard Rule, giới hạn tăng volume,
                  phân kỳ và phủ nhóm cơ chạy trail.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {violations.map((v) => (
                    <div
                      key={v.id}
                      className={`rounded-xl p-3 border text-xs flex flex-col justify-between gap-2 ${
                        v.severity === 'critical'
                          ? 'bg-red-50 border-red-200 text-red-900'
                          : v.severity === 'warning'
                          ? 'bg-amber-50 border-amber-200 text-amber-900'
                          : 'bg-[#F4F3EE] border-[#E2DFD6] text-[#334155]'
                      }`}
                    >
                      <div>
                        <div className="font-bold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {v.title}
                        </div>
                        <p className="mt-1 opacity-90 leading-relaxed">{v.message}</p>
                      </div>

                      {v.code === 'HEAVY_LEG_BEFORE_LONG_RUN' &&
                        v.affectedWorkoutIds?.[0] && (
                          <button
                            id="btn-fix-hard-rule"
                            type="button"
                            onClick={() =>
                              autoResolveHeavyLegConflict(v.affectedWorkoutIds![0])
                            }
                            className="self-start px-3 py-1.5 rounded-lg bg-[#14191F] hover:bg-[#262F39] text-white text-[11px] font-bold"
                          >
                            Tự động dời sang Thứ 4 (An toàn)
                          </button>
                        )}
                      {v.code === 'ACTIVE_INJURY_DELOAD' && (
                        <button
                          type="button"
                          onClick={() => applyInjuryDeload(15)}
                          className="self-start px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold"
                        >
                          Áp dụng giảm tải -15% tuần này
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ================= WEEKLY CALENDAR (MON - SUN) ================= */}
          <section aria-label="Lịch tập luyện theo ngày" className="space-y-3">
            {DAY_META.map((day) => {
              const dayWorkouts = weekWorkouts.filter((w) => w.dayOfWeek === day.key);
              const isToday =
                selectedWeek === plan.currentWeekNumber && day.key === 'Fri';

              return (
                <div
                  key={day.key}
                  className={`rounded-2xl border bg-white p-4 shadow-xs transition-colors ${
                    isToday ? 'border-[#EA580C] ring-1 ring-[#EA580C]/20' : 'border-[#E2DFD6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-mono font-bold uppercase px-2 py-0.5 rounded-md ${
                          isToday
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-[#F4F3EE] text-[#4B5563]'
                        }`}
                      >
                        {day.key}
                      </span>
                      <span className="text-sm font-extrabold text-[#14191F]">
                        {day.label}
                      </span>
                    </div>
                    {dayWorkouts.length === 0 && (
                      <span className="text-xs text-[#94A3B8] font-mono">
                        Trống / Phục hồi
                      </span>
                    )}
                  </div>

                  {dayWorkouts.length > 0 && (
                    <div className="space-y-2.5">
                      {dayWorkouts.map((w) => {
                        const isFlagged = affectedWorkoutIds.has(w.id);
                        const isHeavyLeg = isHeavyLegWorkout(w);
                        return (
                          <div
                            key={w.id}
                            className={`rounded-xl border p-3.5 transition-all ${
                              isFlagged
                                ? 'bg-red-50/60 border-red-300'
                                : w.status === 'Suggested'
                                ? 'bg-amber-50/40 border-amber-200 border-dashed'
                                : w.status === 'Completed'
                                ? 'bg-[#FAF9F6] border-[#E2DFD6]'
                                : 'bg-white border-[#E2DFD6]'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              {/* Clickable workout body -> opens detail & log modal */}
                              <button
                                type="button"
                                onClick={() => openModal(w.id, 'log')}
                                className="text-left flex-1 min-w-0 group"
                              >
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                                      CATEGORY_BADGE[w.category]
                                    }`}
                                  >
                                    {w.category}
                                  </span>
                                  <span
                                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                                      w.status === 'Completed'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : w.status === 'Approved'
                                        ? 'bg-[#14191F] text-white'
                                        : 'bg-amber-200/80 text-amber-950 inline-flex items-center gap-1'
                                    }`}
                                  >
                                    {w.status === 'Suggested' && (
                                      <Sparkles className="w-3 h-3" />
                                    )}
                                    {w.status === 'Suggested'
                                      ? 'AI Đề xuất (Chờ duyệt)'
                                      : w.status === 'Approved'
                                      ? 'Đã duyệt'
                                      : 'Hoàn thành'}
                                  </span>
                                  {isHeavyLeg && (
                                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-800">
                                      Heavy Leg
                                    </span>
                                  )}
                                  {w.externalTags && (
                                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">
                                      External · 4 Tags
                                    </span>
                                  )}
                                </div>

                                <h3 className="mt-1.5 text-sm sm:text-base font-extrabold text-[#14191F] group-hover:text-[#EA580C] transition-colors">
                                  {w.title}
                                </h3>

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#4B5563] tabular-nums">
                                  {w.plannedDistanceKm > 0 && (
                                    <span className="inline-flex items-center gap-1">
                                      <Route className="w-3.5 h-3.5 text-[#EA580C]" />
                                      {w.actualLog
                                        ? `${w.actualLog.actualDistanceKm} km (KH: ${w.plannedDistanceKm})`
                                        : `${w.plannedDistanceKm} km`}
                                    </span>
                                  )}
                                  {w.plannedElevationGainM > 0 && (
                                    <span className="inline-flex items-center gap-1">
                                      <Mountain className="w-3.5 h-3.5 text-[#15803D]" />+
                                      {w.actualLog
                                        ? `${w.actualLog.actualElevationGainM}m`
                                        : `${w.plannedElevationGainM}m D+`}
                                    </span>
                                  )}
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                                    {w.actualLog
                                      ? `${w.actualLog.actualDurationMin} ph · RPE ${w.actualLog.rpe}/10`
                                      : `${w.plannedDurationMin} ph`}
                                  </span>
                                </div>

                                <div className="mt-2 flex flex-wrap gap-1">
                                  {w.targetMuscles.slice(0, 4).map((m) => (
                                    <span
                                      key={m}
                                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F4F3EE] text-[#4B5563]"
                                    >
                                      {MUSCLE_LABELS_VI[m].split(' (')[0]}
                                    </span>
                                  ))}
                                </div>
                              </button>

                              {/* Action Controls: Human-in-the-loop (Approve / Swap / Dismiss) or Log */}
                              <div className="flex flex-wrap sm:flex-col items-center sm:items-end justify-end gap-1.5 shrink-0">
                                {w.status === 'Suggested' ? (
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                      id={`btn-approve-${w.id}`}
                                      type="button"
                                      onClick={() => approveWorkout(w.id)}
                                      className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1 transition-colors"
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                      Duyệt
                                    </button>
                                    <button
                                      id={`btn-swap-${w.id}`}
                                      type="button"
                                      onClick={() => openModal(w.id, 'swap')}
                                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#F4F3EE] border border-[#C9C5B9] text-[#14191F] text-xs font-bold inline-flex items-center gap-1 transition-colors"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                      Đổi
                                    </button>
                                    <button
                                      id={`btn-dismiss-${w.id}`}
                                      type="button"
                                      onClick={() => dismissWorkout(w.id)}
                                      className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-red-50 border border-red-200 text-red-700 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      Bỏ
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => openModal(w.id, 'swap')}
                                      className="px-2.5 py-1.5 rounded-lg bg-[#F4F3EE] hover:bg-[#E2DFD6] text-[#334155] text-xs font-semibold"
                                    >
                                      Đổi
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => openModal(w.id, 'log')}
                                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                        w.status === 'Completed'
                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                          : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                                      }`}
                                    >
                                      {w.status === 'Completed' ? 'Xem Log' : 'Log kết quả'}
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        </>
      )}

      {/* Modals */}
      {activeWorkout && (
        <WorkoutDetailModal
          workout={activeWorkout}
          initialMode={modalInitialMode}
          onClose={() => setActiveWorkoutId(null)}
        />
      )}

      {showExternalImporter && (
        <ExternalWorkoutModal onClose={() => setShowExternalImporter(false)} />
      )}
    </div>
  );
}
