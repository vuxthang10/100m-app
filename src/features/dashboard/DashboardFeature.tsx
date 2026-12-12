'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ClipboardEdit,
  Watch,
} from 'lucide-react';
import { Badge, Button, Card, PhaseProgressBar } from '@/components/ui';
import {
  DASHBOARD_MOCK,
  MockRaceItem,
  NavTabId,
  ViewMode,
} from '@/data/mockData';
import { DashboardEmpty, DashboardSkeleton } from './DashboardStates';

interface DashboardFeatureProps {
  targetRace: MockRaceItem;
  viewMode: ViewMode;
  onNavigate: (tab: NavTabId) => void;
  onOpenTodayWorkout: () => void;
  onRestoreDemo: () => void;
}

export function DashboardFeature({
  targetRace,
  viewMode,
  onNavigate,
  onOpenTodayWorkout,
  onRestoreDemo,
}: DashboardFeatureProps) {
  const [mobileMetric, setMobileMetric] = useState<'km' | 'elev'>('km');

  if (viewMode === 'loading') return <DashboardSkeleton />;
  if (viewMode === 'empty') {
    return (
      <DashboardEmpty
        onSelectRaceTab={() => onNavigate('races')}
        onRestoreDemo={onRestoreDemo}
      />
    );
  }

  const data = DASHBOARD_MOCK;

  return (
    <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* ================= DESKTOP PAGE HEADER (dashboard_desktop/code.html) ================= */}
      <header className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-display-lg text-on-surface">Dashboard</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Vòng chuẩn bị: Races đặt yêu cầu → Training xếp bài → Dashboard đo khoảng cách.
          </p>
        </div>
        <Button variant="outline" onClick={() => onNavigate('races')}>
          <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
          <span>Đổi race mục tiêu</span>
        </Button>
      </header>

      {/* ================= TOP: TARGET RACE, COUNTDOWN & PHASE ================= */}
      <section aria-label="Race mục tiêu và giai đoạn">
        <Card
          variant="primary"
          padding="md"
          className="lg:p-gutter-lg flex flex-col gap-gutter-md"
        >
          {/* Desktop Top Row */}
          <div className="flex items-start lg:items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-sm text-on-primary-container uppercase tracking-wider">
                <span className="hidden lg:inline">Race mục tiêu hiện tại</span>
                <span className="lg:hidden">Race mục tiêu</span>
              </span>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-primary text-balance">
                {targetRace.name}
              </h2>
              <p className="font-mono text-mono-sm lg:text-mono-md text-on-primary-container tabular-nums">
                <span className="hidden lg:inline">
                  {targetRace.location} · +{targetRace.elevationGainM.toLocaleString()}m D+ ·{' '}
                  {targetRace.cutoffLabel}
                </span>
                <span className="lg:hidden font-body text-body-md">
                  {targetRace.regionShort} · +{targetRace.elevationGainM.toLocaleString()}m D+
                </span>
              </p>
            </div>

            {/* Countdown + Phase Badges */}
            <div className="flex items-center gap-gutter-lg shrink-0">
              <div className="bg-primary-container rounded lg:rounded-md px-gutter-sm lg:px-gutter-lg py-gutter-xs lg:py-gutter-sm text-right lg:text-center">
                <span className="font-mono text-mono-lg lg:text-display-lg text-on-primary tabular-nums block">
                  {targetRace.daysCountdown}
                </span>
                <span className="font-label text-label-sm text-on-primary-container">
                  <span className="hidden lg:inline">Ngày đếm ngược</span>
                  <span className="lg:hidden">ngày nữa</span>
                </span>
              </div>

              <div className="hidden lg:block bg-primary-container rounded-md px-gutter-lg py-gutter-sm text-center">
                <span className="font-headline text-headline-md text-secondary-container block">
                  {data.phaseCode}
                </span>
                <span className="font-mono text-mono-sm text-on-primary-container tabular-nums">
                  Tuần {data.currentWeek} / {data.totalWeeks}
                </span>
              </div>
            </div>
          </div>

          <PhaseProgressBar
            steps={data.phaseSteps}
            currentSummary={`Giai đoạn: ${data.phaseCode} (Tuần ${data.currentWeek}/${data.totalWeeks})`}
            percentComplete={data.phasePercent}
          />
        </Card>
      </section>

      {/* ================= MIDDLE: CUMULATIVE KM & ELEVATION GAIN CHARTS ================= */}
      <section aria-label="Biểu đồ tích luỹ kế hoạch và thực tế" className="flex flex-col gap-gutter-sm">
        {/* Mobile Metric Switcher Header (dashboard_mobile/code.html) */}
        <div className="flex md:hidden items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">
            Tích luỹ: Kế hoạch vs Thực tế
          </h2>
          <div
            role="tablist"
            aria-label="Chỉ số tích luỹ"
            className="inline-flex bg-surface-container p-gutter-xs rounded border border-outline-variant gap-gutter-xs"
          >
            <button
              role="tab"
              type="button"
              aria-selected={mobileMetric === 'km'}
              onClick={() => setMobileMetric('km')}
              className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-100 ${
                mobileMetric === 'km'
                  ? 'bg-surface-container-lowest text-on-surface'
                  : 'text-on-surface-variant'
              }`}
            >
              km
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={mobileMetric === 'elev'}
              onClick={() => setMobileMetric('elev')}
              className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-100 ${
                mobileMetric === 'elev'
                  ? 'bg-surface-container-lowest text-on-surface'
                  : 'text-on-surface-variant'
              }`}
            >
              m D+
            </button>
          </div>
        </div>

        {/* Desktop Side-by-Side / Mobile Single Tabbed Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {/* Cumulative KM Card */}
          <Card
            variant="elevated"
            padding="md"
            className={`flex-col gap-gutter-md ${
              mobileMetric === 'km' ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="hidden md:flex items-start justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Quãng đường tích luỹ (km)
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  So sánh Kế hoạch vs Thực tế (Coros MCP)
                </p>
              </div>
              <Badge variant="secondary" mono>
                {data.deltaKmLabel}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  <span className="hidden md:inline">Thực tế</span>
                  <span className="md:hidden">Thực tế (Coros MCP)</span>
                </span>
                <span className="font-mono text-mono-lg text-primary tabular-nums">
                  {data.actualKm.toLocaleString()} km
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  <span className="hidden md:inline">Kế hoạch T{data.currentWeek}</span>
                  <span className="md:hidden">Kế hoạch đến tuần {data.currentWeek}</span>
                </span>
                <span className="font-mono text-mono-lg text-on-surface-variant tabular-nums">
                  {data.plannedKm.toLocaleString()} km
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 360 120"
              className="w-full h-32 overflow-visible"
              aria-label="Biểu đồ km tích luỹ"
            >
              <line x1="0" y1="20" x2="360" y2="20" stroke="#DDE4DE" strokeDasharray="3 3" />
              <line x1="0" y1="60" x2="360" y2="60" stroke="#DDE4DE" strokeDasharray="3 3" />
              <line x1="0" y1="100" x2="360" y2="100" stroke="#DDE4DE" />
              <path
                d="M 0 100 L 60 88 L 120 74 L 180 58 L 240 42 L 300 28 L 360 14"
                fill="none"
                stroke="#717973"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path
                d="M 0 100 L 60 90 L 120 78 L 180 65 L 240 52 L 300 38 L 360 26 L 360 100 Z"
                fill="#C1ECD4"
                fillOpacity="0.45"
              />
              <path
                d="M 0 100 L 60 90 L 120 78 L 180 65 L 240 52 L 300 38 L 360 26"
                fill="none"
                stroke="#012D1D"
                strokeWidth="2.5"
              />
              <circle cx="360" cy="26" r="4" fill="#012D1D" />
              <text x="0" y="116" fill="#414844" fontSize="11" className="font-mono">
                T1
              </text>
              <text x="115" y="116" fill="#414844" fontSize="11" className="font-mono">
                T5
              </text>
              <text x="235" y="116" fill="#414844" fontSize="11" className="font-mono">
                T10
              </text>
              <text x="334" y="116" fill="#012D1D" fontSize="11" fontWeight="700" className="font-mono">
                T14
              </text>
            </svg>

            <div className="flex items-center justify-between text-label-sm font-label pt-gutter-xs border-t border-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <span className="inline-flex items-center gap-gutter-xs text-primary">
                  <span className="w-3 h-0.5 bg-primary inline-block" /> Thực tế
                </span>
                <span className="inline-flex items-center gap-gutter-xs text-on-surface-variant">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-outline inline-block" />{' '}
                  Kế hoạch
                </span>
              </div>
              <span className="font-mono text-mono-sm text-secondary tabular-nums whitespace-nowrap md:hidden">
                Còn thiếu: {data.deltaKmLabel}
              </span>
            </div>
          </Card>

          {/* Cumulative Elevation Gain Card */}
          <Card
            variant="elevated"
            padding="md"
            className={`flex-col gap-gutter-md ${
              mobileMetric === 'elev' ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="hidden md:flex items-start justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Elevation Gain tích luỹ (m D+)
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  So sánh Kế hoạch vs Thực tế (Coros MCP)
                </p>
              </div>
              <Badge variant="secondary" mono>
                {data.deltaElevLabel}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  <span className="hidden md:inline">Thực tế D+</span>
                  <span className="md:hidden">Thực tế (Coros MCP)</span>
                </span>
                <span className="font-mono text-mono-lg text-secondary tabular-nums">
                  +{data.actualElevM.toLocaleString()} m
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  <span className="hidden md:inline">Kế hoạch T{data.currentWeek}</span>
                  <span className="md:hidden">Kế hoạch đến tuần {data.currentWeek}</span>
                </span>
                <span className="font-mono text-mono-lg text-on-surface-variant tabular-nums">
                  +{data.plannedElevM.toLocaleString()} m
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 360 120"
              className="w-full h-32 overflow-visible"
              aria-label="Biểu đồ elevation gain tích luỹ"
            >
              <line x1="0" y1="20" x2="360" y2="20" stroke="#DDE4DE" strokeDasharray="3 3" />
              <line x1="0" y1="60" x2="360" y2="60" stroke="#DDE4DE" strokeDasharray="3 3" />
              <line x1="0" y1="100" x2="360" y2="100" stroke="#DDE4DE" />
              <path
                d="M 0 100 L 60 86 L 120 72 L 180 56 L 240 40 L 300 24 L 360 12"
                fill="none"
                stroke="#717973"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path
                d="M 0 100 L 60 89 L 120 76 L 180 62 L 240 48 L 300 35 L 360 24 L 360 100 Z"
                fill="#FFDBD1"
                fillOpacity="0.55"
              />
              <path
                d="M 0 100 L 60 89 L 120 76 L 180 62 L 240 48 L 300 35 L 360 24"
                fill="none"
                stroke="#A73918"
                strokeWidth="2.5"
              />
              <circle cx="360" cy="24" r="4" fill="#A73918" />
              <text x="0" y="116" fill="#414844" fontSize="11" className="font-mono">
                T1
              </text>
              <text x="115" y="116" fill="#414844" fontSize="11" className="font-mono">
                T5
              </text>
              <text x="235" y="116" fill="#414844" fontSize="11" className="font-mono">
                T10
              </text>
              <text x="334" y="116" fill="#A73918" fontSize="11" fontWeight="700" className="font-mono">
                T14
              </text>
            </svg>

            <div className="flex items-center justify-between text-label-sm font-label pt-gutter-xs border-t border-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <span className="inline-flex items-center gap-gutter-xs text-secondary">
                  <span className="w-3 h-0.5 bg-secondary inline-block" /> Thực tế D+
                </span>
                <span className="inline-flex items-center gap-gutter-xs text-on-surface-variant">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-outline inline-block" />{' '}
                  Kế hoạch D+
                </span>
              </div>
              <span className="font-mono text-mono-sm text-secondary tabular-nums whitespace-nowrap md:hidden">
                Còn thiếu: {data.deltaElevLabel}
              </span>
            </div>
          </Card>
        </div>
      </section>

      {/* ================= BOTTOM: TODAY'S WORKOUT + VOLUME RAMP WARNING ================= */}
      <section
        aria-label="Buổi tập hôm nay và cảnh báo"
        className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch"
      >
        {/* Warning Card — appears FIRST on mobile (order-1), RIGHT 5 cols on desktop (md:order-2 md:col-span-5) */}
        <Card
          variant="warning"
          padding="md"
          role="alert"
          className="order-1 md:order-2 md:col-span-5 flex flex-col justify-between gap-gutter-sm"
        >
          <div className="flex items-start gap-gutter-sm">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-label-lg md:text-title-lg">
                <span className="hidden md:inline">{data.volumeWarning.titleDesktop}</span>
                <span className="md:hidden">{data.volumeWarning.titleMobile}</span>
              </h3>
              <p className="font-body text-body-md text-pretty">
                <span className="hidden md:inline">{data.volumeWarning.bodyDesktop}</span>
                <span className="md:hidden">{data.volumeWarning.bodyMobile}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('training')}
            className="hidden md:inline-block font-label text-label-md underline self-start cursor-pointer"
          >
            Điều chỉnh lịch tuần →
          </button>
        </Card>

        {/* Today's Workout Card — LEFT 7 cols on desktop (md:order-1 md:col-span-7) */}
        <Card
          variant="elevated"
          padding="md"
          className="order-2 md:order-1 md:col-span-7 flex flex-col justify-between gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                {data.todayWorkout.dayLabel}
              </span>
              <Badge variant="secondary">{data.todayWorkout.categoryTag}</Badge>
            </div>
            <h3 className="font-headline text-title-lg md:text-headline-md text-on-surface">
              {data.todayWorkout.title}
            </h3>
            <p className="font-mono text-mono-sm md:text-mono-md text-on-surface-variant tabular-nums">
              {data.todayWorkout.distanceKm} km · +{data.todayWorkout.elevationM} m D+ ·{' '}
              {data.todayWorkout.zoneLabel}
              <span className="hidden md:inline"> · {data.todayWorkout.extraNote}</span>
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
            <Button
              id="btn-dashboard-open-today"
              variant="primary"
              onClick={onOpenTodayWorkout}
              className="flex-1 md:flex-none"
            >
              <ClipboardEdit className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">Mở bài &amp; Log kết quả</span>
              <span className="md:hidden">Xem bài &amp; Log kết quả</span>
            </Button>
            <span className="hidden md:inline font-label text-label-sm text-on-surface-variant">
              {data.todayWorkout.statusNote}
            </span>
          </div>
        </Card>
      </section>

      {/* Mobile Coros MCP Policy Note (matches dashboard_mobile/code.html) */}
      <Card
        variant="tonal"
        padding="sm"
        className="flex lg:hidden items-center gap-gutter-sm"
      >
        <Watch className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <p className="font-body text-label-sm text-on-surface-variant text-pretty">
          Đồng bộ từ <strong>{data.corosDeviceName}</strong> qua{' '}
          <strong>Coros MCP</strong>. Không dùng Strava API để đảm bảo tuân thủ dữ liệu AI.
        </p>
      </Card>
    </div>
  );
}
