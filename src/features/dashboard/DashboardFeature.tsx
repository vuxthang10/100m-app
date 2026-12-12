'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import {
  DASHBOARD_MOCK,
  MockRaceItem,
  MockTrainingWorkout,
  NavTabId,
  TRAINING_WEEK_META,
  ViewMode,
} from '@/data/mockData';
import { DashboardEmpty, DashboardError, DashboardSkeleton } from './DashboardStates';

interface DashboardFeatureProps {
  targetRace: MockRaceItem;
  workouts: MockTrainingWorkout[];
  viewMode: ViewMode;
  onNavigate: (tab: NavTabId) => void;
  onApproveWorkout: (id: string) => void;
  onSwapWorkout: (id: string) => void;
  onOpenLogWorkout: (id: string) => void;
  onRestoreDemo: () => void;
}

export function DashboardFeature({
  targetRace,
  workouts,
  viewMode,
  onNavigate,
  onApproveWorkout,
  onSwapWorkout,
  onOpenLogWorkout,
  onRestoreDemo,
}: DashboardFeatureProps) {
  const [metric, setMetric] = useState<'km' | 'elev'>('km');
  const [scrubIdx, setScrubIdx] = useState<number>(DASHBOARD_MOCK.cumulativeWeeks.length - 1);

  if (viewMode === 'loading') return <DashboardSkeleton />;
  if (viewMode === 'empty') {
    return (
      <DashboardEmpty
        onSelectRaceTab={() => onNavigate('races')}
        onRestoreDemo={onRestoreDemo}
      />
    );
  }
  if (viewMode === 'error') {
    return (
      <DashboardError
        onRetry={onRestoreDemo}
        onOpenTraining={() => onNavigate('training')}
      />
    );
  }

  const data = DASHBOARD_MOCK;
  const weeks = data.cumulativeWeeks;
  const activePoint = weeks[scrubIdx] ?? weeks[weeks.length - 1];

  const isKm = metric === 'km';
  const unit = isKm ? 'km' : 'm D+';
  const prefix = isKm ? '' : '+';

  const planSeries = weeks.map((w) => (isKm ? w.plannedKm : w.plannedElevM));
  const actSeries = weeks.map((w) => (isKm ? w.actualKm : w.actualElevM));
  const weeklyIncrements = actSeries.map((v, i) => (i === 0 ? v : Math.max(0, v - actSeries[i - 1])));
  const maxWeeklyInc = Math.max(...weeklyIncrements, 1);
  const maxVal = planSeries[planSeries.length - 1] * 1.06;

  const chartLeft = 42;
  const chartRight = 626;
  const chartSpan = chartRight - chartLeft;
  const chartBottom = 180;
  const chartHeight = 152;

  const toCoords = (arr: number[]) =>
    arr.map((val, idx) => {
      const x = Math.round(chartLeft + (idx / (arr.length - 1)) * chartSpan);
      const y = Math.round(chartBottom - (val / maxVal) * chartHeight);
      return [x, y] as const;
    });

  const planPts = toCoords(planSeries);
  const actPts = toCoords(actSeries);

  const toPathD = (pts: ReadonlyArray<readonly [number, number]>) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');

  const planD = toPathD(planPts);
  const actD = toPathD(actPts);
  const areaD = `${actD} L ${chartRight} ${chartBottom} L ${chartLeft} ${chartBottom} Z`;

  const scrubX = actPts[scrubIdx]?.[0] ?? chartRight;
  const scrubY = actPts[scrubIdx]?.[1] ?? 40;

  const actualValue = isKm ? activePoint.actualKm : activePoint.actualElevM;
  const plannedValue = isKm ? activePoint.plannedKm : activePoint.plannedElevM;
  const gapValue = actualValue - plannedValue;
  const activeWeeklyGain = weeklyIncrements[scrubIdx] ?? 0;

  const yMidLabel = isKm ? '640' : '27k';
  const yTopLabel = isKm ? '1,280' : '54k';

  const handleScrubPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 640;
    const ratio = Math.max(0, Math.min(1, (relX - chartLeft) / chartSpan));
    setScrubIdx(Math.round(ratio * (weeks.length - 1)));
  };

  const handleScrubKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setScrubIdx((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setScrubIdx((prev) => Math.min(weeks.length - 1, prev + 1));
    }
  };

  // Understated dot indicators for routine states; tinted badges only for states demanding decision
  const renderStatusIndicator = (w: MockTrainingWorkout) => {
    switch (w.status) {
      case 'completed_coros':
        return (
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ok-ink)] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ok-dot)]" aria-hidden="true" />
            <span>{w.statusLabel}</span>
          </span>
        );
      case 'approved':
        return (
          <span className="font-mono text-xs font-semibold text-[var(--ink-2)] whitespace-nowrap">
            {w.statusLabel}
          </span>
        );
      case 'ai_proposed':
        return <Badge variant="secondary">{w.statusLabel}</Badge>;
      case 'suggested_reduce':
        return <Badge variant="warning">{w.statusLabel}</Badge>;
    }
  };

  return (
    <div className="flex flex-col">
      {/* ================= FULL-BLEED ALPINE MOUNTAIN HORIZON ================= */}
      <section
        aria-label="Mục tiêu giải 100M và đếm ngược"
        data-dark-surface="true"
        className="relative overflow-hidden bg-[var(--horizon-bg)] text-white border-b border-[var(--topbar-border)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={targetRace.imageUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[center_36%] opacity-65 scale-[1.01] select-none pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'var(--horizon-scrim)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 pt-4 md:pt-7 pb-3 md:pb-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 md:gap-6 items-end">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#C1ECD4]">
              <span>Race mục tiêu · {targetRace.location}</span>
              <button
                type="button"
                onClick={() => onNavigate('races')}
                className="inline-flex items-center gap-1 text-white hover:text-[#C1ECD4] underline underline-offset-4 cursor-pointer border border-transparent rounded px-1 py-0.5 normal-case tracking-normal"
              >
                <span>Đổi giải</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <h1 className="mt-1 text-[24px] sm:text-[32px] lg:text-[38px] leading-[1.06] font-extrabold tracking-[-0.025em] text-white text-balance">
              {targetRace.name}
            </h1>
            <div className="mt-1.5 font-mono text-[13px] text-[#E2F8EB] tabular-nums flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span>+{targetRace.elevationGainM.toLocaleString()}m D+</span>
              <span className="hidden sm:inline opacity-60" aria-hidden="true">
                /
              </span>
              <span>{targetRace.cutoffLabel}</span>
              <span className="hidden sm:inline opacity-60" aria-hidden="true">
                /
              </span>
              <span>
                {data.phaseCode} · Tuần {data.currentWeek}/{data.totalWeeks}
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between md:justify-end gap-6 pt-2.5 md:pt-0 border-t md:border-t-0 md:border-l border-white/25 md:pl-6">
            <div className="flex flex-col">
              <div className="font-mono tabular-nums text-[40px] sm:text-[52px] leading-[0.9] font-bold tracking-[-0.04em] text-white">
                {targetRace.daysCountdown}
              </div>
              <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#C1ECD4]">
                Ngày tới Race Day
              </div>
            </div>
            <div className="flex flex-col text-right md:text-left">
              <div
                className="font-mono tabular-nums text-[28px] sm:text-[34px] leading-[0.95] font-bold tracking-[-0.03em]"
                style={{ color: 'var(--phase-active)' }}
              >
                {data.phasePercent}%
              </div>
              <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#C1ECD4]">
                Chu kỳ {data.totalWeeks} tuần
              </div>
            </div>
          </div>
        </div>

        {/* 4-Phase Progression Strip */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 pb-3 md:pb-5 grid grid-cols-4 gap-2 sm:gap-3">
          {data.phaseSteps.map((step) => (
            <div key={step.id} className="min-w-0">
              <div className="h-1 rounded-full bg-white/25 overflow-hidden mb-1.5">
                <span
                  className="block h-full rounded-full"
                  style={{
                    width: `${step.percent}%`,
                    backgroundColor:
                      step.status === 'done'
                        ? '#FFFFFF'
                        : step.status === 'active'
                          ? 'var(--phase-active)'
                          : 'transparent',
                  }}
                />
              </div>
              <div
                className={`text-xs truncate ${
                  step.status === 'active'
                    ? 'font-bold text-white'
                    : 'font-medium text-[#D7F2E2]'
                }`}
              >
                <span className="hidden sm:inline">{step.desktopLabel}</span>
                <span className="sm:hidden">{step.mobileLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HAIRLINE 2-COLUMN WORKSPACE (FIRST 5 SECONDS) ================= */}
      <div className="max-w-[1280px] w-full mx-auto px-4 md:px-6 pt-4 md:pt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,0.98fr)] gap-6 lg:gap-8 items-start">
        {/* LEFT COLUMN: 14-WEEK CUMULATIVE TELEMETRY + WEEKLY DELOAD BARS */}
        <section aria-label="Biểu đồ tích luỹ 14 tuần" className="min-w-0">
          <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[var(--rule)]">
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
              Tích luỹ đến Tuần {data.currentWeek}
            </h2>
            <div
              role="tablist"
              aria-label="Chọn chỉ số tích luỹ"
              className="inline-flex gap-1 bg-[var(--surface-tint)] p-1 rounded-[8px] border border-[var(--rule)] shrink-0"
            >
              <button
                id="btn-metric-km"
                role="tab"
                type="button"
                aria-selected={isKm}
                onClick={() => setMetric('km')}
                className={`min-h-[28px] px-3 py-1 rounded-[6px] text-xs font-bold whitespace-nowrap cursor-pointer transition-colors border ${
                  isKm
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                    : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                KM
              </button>
              <button
                id="btn-metric-elev"
                role="tab"
                type="button"
                aria-selected={!isKm}
                onClick={() => setMetric('elev')}
                className={`min-h-[28px] px-3 py-1 rounded-[6px] text-xs font-bold whitespace-nowrap cursor-pointer transition-colors border ${
                  !isKm
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                    : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                m D+
              </button>
            </div>
          </div>

          {/* 3-Column Horizontal Tabular Readout (Fits 3-across even on 390px!) */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3 pb-2">
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--ink-2)] truncate">
                Thực tế (Coros)
              </div>
              <div
                className="mt-0.5 font-mono tabular-nums text-[16px] sm:text-[25px] font-bold tracking-[-0.03em] whitespace-nowrap"
                style={{ color: isKm ? 'var(--chart-km)' : 'var(--chart-elev)' }}
              >
                {prefix}
                {actualValue.toLocaleString()}{' '}
                <span className="text-xs sm:text-[15px] font-semibold">{unit}</span>
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--ink-2)] truncate">
                Kế hoạch T{activePoint.week}
              </div>
              <div className="mt-0.5 font-mono tabular-nums text-[16px] sm:text-[25px] font-bold tracking-[-0.03em] text-[var(--ink-2)] whitespace-nowrap">
                {prefix}
                {plannedValue.toLocaleString()}{' '}
                <span className="text-xs sm:text-[15px] font-semibold">{unit}</span>
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--ink-2)] truncate">
                Còn thiếu
              </div>
              <div className="mt-0.5 font-mono tabular-nums text-[16px] sm:text-[25px] font-bold tracking-[-0.03em] text-[var(--blaze)] whitespace-nowrap">
                {gapValue.toLocaleString()}{' '}
                <span className="text-xs sm:text-[15px] font-semibold">{unit}</span>
              </div>
            </div>
          </div>

          {/* Signature 1: Self-Drawing 14-Week Curve + Weekly Deload Bars + Pointer/Keyboard Scrubber */}
          <div className="pt-1 pb-2.5 border-b border-[var(--rule)]">
            <svg
              key={metric}
              viewBox="0 0 640 206"
              role="slider"
              tabIndex={0}
              aria-label="Biểu đồ tích luỹ 14 tuần — rê chuột hoặc bấm mũi tên trái/phải để soi từng tuần"
              aria-valuemin={1}
              aria-valuemax={weeks.length}
              aria-valuenow={activePoint.week}
              aria-valuetext={`Tuần ${activePoint.week}: Thực tế ${prefix}${actualValue.toLocaleString()} ${unit}, Kế hoạch ${prefix}${plannedValue.toLocaleString()} ${unit}`}
              onPointerMove={handleScrubPointer}
              onPointerDown={handleScrubPointer}
              onKeyDown={handleScrubKey}
              className="w-full h-[164px] md:h-[202px] block overflow-visible cursor-crosshair touch-none select-none rounded-[6px]"
            >
              <defs>
                <linearGradient id="blazzieAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                    stopOpacity="0.18"
                  />
                  <stop
                    offset="100%"
                    stopColor={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                    stopOpacity="0.01"
                  />
                </linearGradient>
              </defs>

              {/* Horizontal grid lines + Quiet Y-axis ticks */}
              <g stroke="var(--chart-grid)" strokeWidth="1">
                <line x1={chartLeft} y1="28" x2={chartRight} y2="28" strokeDasharray="3 4" />
                <line x1={chartLeft} y1="104" x2={chartRight} y2="104" strokeDasharray="3 4" />
                <line x1={chartLeft} y1={chartBottom} x2={chartRight} y2={chartBottom} />
              </g>
              <g fill="var(--ink-2)" fontSize="12" className="font-mono">
                <text x="0" y="32">
                  {yTopLabel}
                </text>
                <text x="0" y="108">
                  {yMidLabel}
                </text>
                <text x="0" y={chartBottom}>
                  0
                </text>
              </g>

              {/* Deload shading columns (T4, T8, T12) */}
              {[3, 7, 11].map((idx) => {
                const cx = Math.round(chartLeft + (idx / (weeks.length - 1)) * chartSpan);
                return (
                  <rect
                    key={idx}
                    x={cx - 14}
                    y="22"
                    width="28"
                    height={chartBottom - 22}
                    fill="var(--chart-deload)"
                  />
                );
              })}

              {/* Weekly Volume Bars (make T4↓ T8↓ T12↓ deload dips unmistakably legible) */}
              {weeks.map((w, idx) => {
                const cx = Math.round(chartLeft + (idx / (weeks.length - 1)) * chartSpan);
                const inc = weeklyIncrements[idx] ?? 0;
                const barH = Math.max(8, Math.round((inc / maxWeeklyInc) * 56));
                const isSelected = idx === scrubIdx;
                return (
                  <rect
                    key={w.week}
                    x={cx - 6}
                    y={chartBottom - barH}
                    width="12"
                    height={barH}
                    rx="2"
                    fill={
                      w.isDeload
                        ? 'var(--chart-bar-deload)'
                        : 'var(--chart-bar)'
                    }
                    opacity={isSelected ? 1 : 0.72}
                  />
                );
              })}

              {/* Area & Planned Dashed Curve */}
              <path d={areaD} fill="url(#blazzieAreaGrad)" />
              <path
                d={planD}
                fill="none"
                stroke="var(--chart-plan)"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Self-Drawing Actual Curve */}
              <path
                d={actD}
                pathLength={1}
                fill="none"
                stroke={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                strokeWidth="3"
                strokeLinecap="round"
                className="blazzie-draw-line"
              />

              {/* Live Plumb Line & Summit Dot */}
              <line
                x1={scrubX}
                y1="22"
                x2={scrubX}
                y2={chartBottom}
                stroke={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                strokeWidth="1.25"
                strokeDasharray="2 3"
                opacity="0.7"
              />
              <circle
                cx={scrubX}
                cy={scrubY}
                r="8"
                fill={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                opacity="0.18"
              />
              <circle
                cx={scrubX}
                cy={scrubY}
                r="4.5"
                fill={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                stroke="var(--ground)"
                strokeWidth="2"
              />

              {/* X-Axis Labels — Strictly >=12px */}
              <g fill="var(--ink-2)" fontSize="12" className="font-mono">
                <text x={chartLeft - 4} y="200">
                  T1
                </text>
                <text x={Math.round(chartLeft + (3 / 13) * chartSpan) - 10} y="200">
                  T4↓
                </text>
                <text x={Math.round(chartLeft + (7 / 13) * chartSpan) - 10} y="200">
                  T8↓
                </text>
                <text x={Math.round(chartLeft + (11 / 13) * chartSpan) - 14} y="200">
                  T12↓
                </text>
                <text
                  x={chartRight - 18}
                  y="200"
                  fontWeight="700"
                  fill={isKm ? 'var(--chart-km)' : 'var(--chart-elev)'}
                >
                  T14
                </text>
              </g>
            </svg>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-2)] tabular-nums">
              <span>
                T{activePoint.week}
                {activePoint.isDeload ? ' (Giảm tải)' : ''}: +{activeWeeklyGain.toLocaleString()}{' '}
                {unit}/tuần · Rê chuột / ←→ để soi
              </span>
              <span className="inline-flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-3.5 border-t-2 inline-block hc-legend-swatch"
                    style={{ borderColor: isKm ? 'var(--chart-km)' : 'var(--chart-elev)' }}
                  />
                  Thực tế
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 border-t-2 border-dashed border-[var(--chart-plan)] inline-block hc-legend-swatch" />
                  Kế hoạch
                </span>
              </span>
            </div>
          </div>

          {/* Quiet Inline Warning Strip */}
          <div
            role="alert"
            className="mt-3.5 px-3.5 py-2.5 border-l-[3px] border-l-[var(--warn-border)] border-y border-r border-y-transparent border-r-transparent bg-[var(--warn-bg)] text-[var(--warn-ink)] rounded-r-[8px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]"
          >
            <p className="m-0 leading-snug">
              <strong className="font-bold">{data.volumeWarning.title}</strong> —{' '}
              {data.volumeWarning.body}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('training')}
              className="shrink-0 self-start sm:self-center text-xs font-bold text-[var(--blaze)] hover:underline cursor-pointer border border-transparent rounded px-1 py-0.5 whitespace-nowrap"
            >
              Điều chỉnh →
            </button>
          </div>
        </section>

        {/* RIGHT COLUMN: 7-DAY WEEKLY SCHEDULE (VISIBLE IN FIRST 5 SECONDS) */}
        <section aria-label="Lịch tập tuần 14" className="min-w-0">
          <div className="flex items-baseline justify-between gap-3 pb-2.5 border-b border-[var(--rule)]">
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
              Lịch tập Tuần {TRAINING_WEEK_META.weekNumber} · {TRAINING_WEEK_META.phase}
            </h2>
            <span className="font-mono text-xs text-[var(--ink-2)] tabular-nums whitespace-nowrap">
              {TRAINING_WEEK_META.targetKm} km · +{TRAINING_WEEK_META.targetElevM.toLocaleString()}m D+
            </span>
          </div>

          <div className="flex flex-col">
            {workouts.map((w) => {
              const isToday = Boolean(w.highlightToday);
              const isProposed = w.status === 'ai_proposed';
              return (
                <div
                  key={w.id}
                  className={`relative grid grid-cols-[62px_minmax(0,1fr)_auto] gap-x-3 gap-y-2 items-center py-3 px-2.5 border-b border-[var(--rule)] transition-colors ${
                    isToday
                      ? 'overflow-hidden bg-[var(--surface)] rounded-[8px] pl-4 my-1 border border-[var(--rule)] before:content-[""] before:absolute before:left-0 before:inset-y-0 before:w-[3px] before:bg-[var(--accent)]'
                      : ''
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      isToday ? 'text-[var(--accent)]' : 'text-[var(--ink-2)]'
                    }`}
                  >
                    {w.shortDay}
                  </span>

                  <div className="min-w-0">
                    <div className="font-bold text-[14px] text-[var(--ink)] leading-snug">
                      {w.title}
                    </div>
                    <div
                      className={`mt-0.5 text-xs text-[var(--ink-2)] leading-snug ${
                        w.isNoteBody ? 'font-sans' : 'font-mono tabular-nums'
                      }`}
                    >
                      {w.meta}
                    </div>
                  </div>

                  <div className="shrink-0">{renderStatusIndicator(w)}</div>

                  {isToday && (
                    <div className="col-start-1 sm:col-start-2 col-span-3 sm:col-span-2 flex flex-wrap items-center gap-2 pt-1">
                      {isProposed && (
                        <Button
                          id="btn-dash-approve-today"
                          variant="primary"
                          size="sm"
                          onClick={() => onApproveWorkout(w.id)}
                        >
                          Duyệt bài
                        </Button>
                      )}
                      <Button
                        id="btn-dash-log-today"
                        variant={isProposed ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => onOpenLogWorkout(w.id)}
                      >
                        Log kết quả
                      </Button>
                      {isProposed && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onSwapWorkout(w.id)}
                        >
                          Đổi bài
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-2)]">
            <span>Tuần giảm tải kế tiếp: Tuần {TRAINING_WEEK_META.nextDeloadWeek}</span>
            <button
              type="button"
              onClick={() => onNavigate('training')}
              className="font-bold text-[var(--accent)] hover:underline cursor-pointer border border-transparent rounded px-1 py-0.5"
            >
              Mở toàn bộ giáo án &amp; Anatomy →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
