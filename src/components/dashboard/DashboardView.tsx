'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Radio,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useBlazzie } from '@/context/BlazzieContext';
import { TrainingPhase } from '@/types';
import { CumulativeCharts } from './CumulativeCharts';

const PHASES: TrainingPhase[] = ['Base', 'Build', 'Peak', 'Taper'];

const PHASE_STYLE: Record<TrainingPhase, string> = {
  Base: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
  Build: 'bg-[#EA580C]/25 text-orange-200 border-[#EA580C]/40',
  Peak: 'bg-amber-500/25 text-amber-200 border-amber-400/40',
  Taper: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40',
};

export function DashboardView() {
  const {
    targetRace,
    targetRaceVerdict,
    daysToRace,
    plan,
    todayWorkout,
    openTodayWorkoutLog,
    setActiveTab,
    violations,
    autoResolveHeavyLegConflict,
    applyInjuryDeload,
    corosStatus,
    isSyncingCoros,
    lastSyncMessage,
    triggerCorosSync,
  } = useBlazzie();

  const riskAlerts = violations.filter(
    (v) => v.severity === 'critical' || v.severity === 'warning'
  );

  const formattedSyncTime = new Date(corosStatus.lastSyncedAt).toLocaleTimeString(
    'vi-VN',
    { hour: '2-digit', minute: '2-digit' }
  );

  return (
    <div className="space-y-5">
      {/* ================= HEADER: TARGET RACE + D-XX + PHASE ================= */}
      <section className="topo-banner rounded-2xl text-white p-5 sm:p-6 shadow-sm border border-[#242C35]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#FB923C]">
                <Flag className="w-3.5 h-3.5" />
                Giải mục tiêu (Target Race)
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border ${
                  PHASE_STYLE[plan.currentPhase]
                }`}
              >
                Giai đoạn: {plan.currentPhase}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/10 text-[#CBD5E1]">
                Tuần {plan.currentWeekNumber}/{plan.totalWeeks}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {targetRace.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-mono text-[#CBD5E1]">
              <span>{targetRace.location}</span>
              <span className="text-[#475569]">•</span>
              <span className="tabular-nums">{targetRace.distanceKm} km</span>
              <span className="text-[#475569]">•</span>
              <span className="tabular-nums">
                +{targetRace.elevationGainM.toLocaleString()}m D+
              </span>
              <span className="text-[#475569]">•</span>
              <span>
                Độ khó AI:{' '}
                <strong className="text-[#FB923C]">
                  {targetRaceVerdict.overallDifficultyScore}/100
                </strong>
              </span>
            </div>
          </div>

          {/* D-XX Countdown Telemetry Block */}
          <div className="flex items-center gap-4 md:flex-col md:items-end shrink-0">
            <div className="px-4 py-3 rounded-xl bg-[#1E252D] border border-[#2F3A47] text-center min-w-[132px]">
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
                Đếm ngược Race Day
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#FB923C] tabular-nums leading-tight mt-0.5">
                D-{daysToRace}
              </div>
              <div className="text-[11px] font-mono text-[#CBD5E1] mt-0.5">
                {targetRace.raceDate}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('races')}
              className="text-xs font-semibold text-[#CBD5E1] hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              Xem phân tích giải đấu
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Periodization Strip: Base -> Build -> Peak -> Taper */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="grid grid-cols-4 gap-2">
            {PHASES.map((phase, idx) => {
              const currentIdx = PHASES.indexOf(plan.currentPhase);
              const isCurrent = phase === plan.currentPhase;
              const isPast = idx < currentIdx;
              return (
                <div key={phase} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span
                      className={
                        isCurrent
                          ? 'text-[#FB923C] font-bold'
                          : isPast
                          ? 'text-emerald-400'
                          : 'text-[#64748B]'
                      }
                    >
                      {phase}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] text-[#94A3B8] hidden sm:inline">
                        Đang tập
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isCurrent
                          ? 'bg-[#EA580C] w-2/3'
                          : isPast
                          ? 'bg-emerald-500 w-full'
                          : 'w-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= RISK WARNING BANNER (AUTO-TRIGGERED) ================= */}
      {riskAlerts.length > 0 && (
        <section
          aria-label="Cảnh báo rủi ro tập luyện"
          className="rounded-2xl border border-red-200 bg-red-50/90 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
              Cảnh báo rủi ro đang kích hoạt ({riskAlerts.length})
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('training')}
              className="text-xs font-semibold text-red-700 hover:text-red-900 underline underline-offset-2"
            >
              Xử lý trong lịch tập
            </button>
          </div>

          <div className="space-y-2.5">
            {riskAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white/85 rounded-xl p-3.5 border border-red-200/80"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                        alert.severity === 'critical'
                          ? 'bg-red-600 text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {alert.severity === 'critical' ? 'Ưu tiên cao' : 'Cảnh báo'}
                    </span>
                    <span className="text-sm font-bold text-[#14191F]">{alert.title}</span>
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{alert.message}</p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  {alert.code === 'HEAVY_LEG_BEFORE_LONG_RUN' &&
                    alert.affectedWorkoutIds?.[0] && (
                      <button
                        type="button"
                        onClick={() =>
                          autoResolveHeavyLegConflict(alert.affectedWorkoutIds![0])
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#14191F] hover:bg-[#262F39] text-white text-xs font-semibold transition-colors"
                      >
                        Dời sang ngày an toàn
                      </button>
                    )}
                  {alert.code === 'ACTIVE_INJURY_DELOAD' && (
                    <button
                      type="button"
                      onClick={() => applyInjuryDeload(15)}
                      className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                    >
                      Giảm tải -15% tuần này
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= CENTER: PLANNED VS ACTUAL CHARTS ================= */}
      <CumulativeCharts
        history={plan.weeklyHistory}
        currentWeekNumber={plan.currentWeekNumber}
      />

      {/* ================= BOTTOM: TODAY WORKOUT + COROS MCP SYNC ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Card: Buổi tập hôm nay */}
        <section className="lg:col-span-3 bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#EA580C] font-bold">
                Buổi tập hôm nay · Thứ 6 (11/12)
              </span>
              {todayWorkout && (
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                    todayWorkout.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : todayWorkout.status === 'Approved'
                      ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {todayWorkout.status === 'Completed'
                    ? 'Đã hoàn thành'
                    : todayWorkout.status === 'Approved'
                    ? 'Đã duyệt'
                    : 'Đề xuất AI'}
                </span>
              )}
            </div>

            {todayWorkout ? (
              <>
                <h2 className="mt-2 text-lg sm:text-xl font-extrabold text-[#14191F]">
                  {todayWorkout.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                  {todayWorkout.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-[#F4F3EE] p-3">
                    <div className="text-[11px] font-mono text-[#64748B]">Quãng đường</div>
                    <div className="mt-0.5 text-base font-extrabold font-mono tabular-nums text-[#14191F]">
                      {todayWorkout.actualLog
                        ? `${todayWorkout.actualLog.actualDistanceKm} km`
                        : `${todayWorkout.plannedDistanceKm} km`}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F4F3EE] p-3">
                    <div className="text-[11px] font-mono text-[#64748B]">Độ cao D+</div>
                    <div className="mt-0.5 text-base font-extrabold font-mono tabular-nums text-[#14191F]">
                      +
                      {todayWorkout.actualLog
                        ? todayWorkout.actualLog.actualElevationGainM
                        : todayWorkout.plannedElevationGainM}
                      m
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F4F3EE] p-3">
                    <div className="text-[11px] font-mono text-[#64748B]">Thời lượng</div>
                    <div className="mt-0.5 text-base font-extrabold font-mono tabular-nums text-[#14191F] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                      {todayWorkout.actualLog
                        ? todayWorkout.actualLog.actualDurationMin
                        : todayWorkout.plannedDurationMin}{' '}
                      ph
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-[#64748B]">Hôm nay là ngày nghỉ phục hồi.</p>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#ECEAE3] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#64748B]">
              {todayWorkout?.actualLog ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Đã ghi nhận RPE {todayWorkout.actualLog.rpe}/10 ({todayWorkout.actualLog.source})
                </span>
              ) : (
                <span>Bấm để mở màn hình chi tiết & nhập kết quả thực tế (RPE, km, D+)</span>
              )}
            </div>
            <button
              id="btn-open-today-workout"
              type="button"
              onClick={openTodayWorkoutLog}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors shadow-xs"
            >
              {todayWorkout?.actualLog ? 'Xem / Sửa Log' : 'Log buổi tập hôm nay'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Card: COROS MCP Sync Status */}
        <section className="lg:col-span-2 bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#14191F] text-emerald-400 flex items-center justify-center">
                  <Radio className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-[#14191F]">
                    Đồng bộ COROS MCP
                  </h2>
                  <p className="text-[11px] font-mono text-[#64748B]">
                    {corosStatus.deviceName}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-mono font-bold">
                {corosStatus.connectionState === 'syncing' ? 'Đang đồng bộ...' : 'Connected'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-[#F4F3EE]">
                <div className="text-[10px] font-mono uppercase text-[#64748B]">Load 7d</div>
                <div className="text-base font-extrabold font-mono tabular-nums text-[#14191F] mt-0.5">
                  {corosStatus.trainingLoad7d}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#F4F3EE]">
                <div className="text-[10px] font-mono uppercase text-[#64748B]">Fitness</div>
                <div className="text-base font-extrabold font-mono tabular-nums text-emerald-700 mt-0.5">
                  {corosStatus.baseFitness}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#F4F3EE]">
                <div className="text-[10px] font-mono uppercase text-[#64748B]">Fatigue</div>
                <div className="text-base font-extrabold font-mono tabular-nums text-amber-700 mt-0.5">
                  {corosStatus.fatigueIndex}
                </div>
              </div>
            </div>

            <div className="mt-3.5 p-2.5 rounded-xl bg-[#F4F3EE] border border-[#E2DFD6] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#4B5563] leading-snug">
                <strong className="text-[#14191F]">Strava-Free AI Policy:</strong> Dữ liệu tập
                luyện cấp cho AI chỉ lấy trực tiếp từ <strong>COROS MCP</strong> & log thủ
                công (không dùng Strava API).
              </p>
            </div>

            {lastSyncMessage && (
              <div
                className={`mt-2.5 text-xs rounded-lg px-3 py-2 flex items-center gap-1.5 border ${
                  corosStatus.connectionState === 'error'
                    ? 'text-red-700 bg-red-50 border-red-200'
                    : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                <span>{lastSyncMessage}</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#ECEAE3] flex items-center justify-between gap-2">
            <div className="text-[11px] font-mono text-[#64748B]">
              Lần cuối: {formattedSyncTime} · {corosStatus.syncedActivitiesCount} buổi
            </div>
            <button
              id="btn-coros-sync"
              type="button"
              disabled={isSyncingCoros}
              onClick={triggerCorosSync}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14191F] hover:bg-[#262F39] disabled:opacity-60 text-white text-xs font-bold transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingCoros ? 'animate-spin' : ''}`} />
              {isSyncingCoros ? 'Đang sync...' : 'Đồng bộ ngay'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
