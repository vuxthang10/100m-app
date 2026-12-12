'use client';

import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { Mountain, Route } from 'lucide-react';
import { WeeklyVolumePoint } from '@/types';

interface CumulativeChartsProps {
  history: WeeklyVolumePoint[];
  currentWeekNumber: number;
}

export function CumulativeCharts({
  history,
  currentWeekNumber,
}: CumulativeChartsProps) {
  const currentMetrics = useMemo(() => {
    const current = history.find((w) => w.weekNumber === currentWeekNumber);
    const totalPlannedKm = history[history.length - 1]?.cumulativePlannedKm ?? 0;
    const totalPlannedElev =
      history[history.length - 1]?.cumulativePlannedElevationM ?? 0;

    const plannedToDateKm = current?.cumulativePlannedKm ?? 0;
    const actualToDateKm = current?.cumulativeActualKm ?? 0;
    const plannedToDateElev = current?.cumulativePlannedElevationM ?? 0;
    const actualToDateElev = current?.cumulativeActualElevationM ?? 0;

    const kmAdherencePct =
      plannedToDateKm > 0 ? Math.round((actualToDateKm / plannedToDateKm) * 100) : 0;
    const elevAdherencePct =
      plannedToDateElev > 0
        ? Math.round((actualToDateElev / plannedToDateElev) * 100)
        : 0;

    return {
      totalPlannedKm,
      totalPlannedElev,
      plannedToDateKm,
      actualToDateKm,
      plannedToDateElev,
      actualToDateElev,
      kmAdherencePct,
      elevAdherencePct,
    };
  }, [history, currentWeekNumber]);

  const currentLabel =
    history.find((h) => h.weekNumber === currentWeekNumber)?.label ??
    `W${currentWeekNumber}`;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* 1. Cumulative Distance (km) */}
      <section className="bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#64748B]">
              <Route className="w-4 h-4 text-[#EA580C]" />
              Quãng đường tích luỹ (KM)
            </div>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold font-mono tabular-nums text-[#14191F]">
                {currentMetrics.actualToDateKm.toLocaleString()}
                <span className="text-sm font-semibold text-[#64748B] ml-1">km</span>
              </span>
              <span className="text-xs font-mono text-[#64748B] tabular-nums">
                / {currentMetrics.plannedToDateKm.toLocaleString()} km kế hoạch đến W
                {currentWeekNumber}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tabular-nums ${
                currentMetrics.kmAdherencePct >= 88
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {currentMetrics.kmAdherencePct}% tiến độ
            </span>
            <span className="text-[11px] font-mono text-[#6B7280] mt-1 tabular-nums">
              Đích 16 tuần: {currentMetrics.totalPlannedKm.toLocaleString()} km
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#4B5563] mb-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#94A3B8] inline-block border-t border-dashed border-[#64748B]" />
            Kế hoạch (Planned)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#14191F]">
            <span className="w-3 h-1 rounded-full bg-[#EA580C] inline-block" />
            Thực tế (Actual)
          </span>
          <span className="ml-auto text-[11px] font-mono text-[#64748B]">
            ↓ = Tuần Deload
          </span>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="actualKmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EA580C" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#EA580C" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECEAE3" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={{ stroke: '#E2DFD6' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#14191F',
                  border: '1px solid #2D3743',
                  borderRadius: '12px',
                  color: '#F4F3EE',
                  fontSize: '12px',
                }}
                formatter={(value, name) => [
                  `${Number(value).toLocaleString()} km`,
                  name === 'cumulativePlannedKm' ? 'Kế hoạch tích luỹ' : 'Thực tế tích luỹ',
                ]}
                labelFormatter={(label) => `Tuần ${label}`}
              />
              <ReferenceLine
                x={currentLabel}
                stroke="#14191F"
                strokeDasharray="3 3"
                label={{
                  value: 'Hiện tại',
                  position: 'insideTopRight',
                  fill: '#14191F',
                  fontSize: 10,
                }}
              />
              <Area
                type="monotone"
                dataKey="cumulativePlannedKm"
                stroke="#64748B"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="transparent"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="cumulativeActualKm"
                stroke="#EA580C"
                strokeWidth={2.8}
                fill="url(#actualKmGrad)"
                connectNulls={false}
                dot={{ r: 3, fill: '#EA580C', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#EA580C' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 2. Cumulative Elevation Gain (m D+) */}
      <section className="bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#64748B]">
              <Mountain className="w-4 h-4 text-[#15803D]" />
              Độ cao tích luỹ (D+ m)
            </div>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold font-mono tabular-nums text-[#14191F]">
                {currentMetrics.actualToDateElev.toLocaleString()}
                <span className="text-sm font-semibold text-[#64748B] ml-1">m</span>
              </span>
              <span className="text-xs font-mono text-[#64748B] tabular-nums">
                / {currentMetrics.plannedToDateElev.toLocaleString()} m kế hoạch đến W
                {currentWeekNumber}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tabular-nums ${
                currentMetrics.elevAdherencePct >= 88
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {currentMetrics.elevAdherencePct}% tiến độ
            </span>
            <span className="text-[11px] font-mono text-[#6B7280] mt-1 tabular-nums">
              Đích 16 tuần: {currentMetrics.totalPlannedElev.toLocaleString()} m D+
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#4B5563] mb-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#94A3B8] inline-block border-t border-dashed border-[#64748B]" />
            Kế hoạch D+ (Planned)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#14191F]">
            <span className="w-3 h-1 rounded-full bg-[#15803D] inline-block" />
            Thực tế D+ (Actual)
          </span>
          <span className="ml-auto text-[11px] font-mono text-[#64748B]">
            Mục tiêu 100M Vert
          </span>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 8, right: 12, left: -4, bottom: 0 }}>
              <defs>
                <linearGradient id="actualElevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#15803D" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#15803D" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ECEAE3" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={{ stroke: '#E2DFD6' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${Math.round(Number(v) / 1000)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#14191F',
                  border: '1px solid #2D3743',
                  borderRadius: '12px',
                  color: '#F4F3EE',
                  fontSize: '12px',
                }}
                formatter={(value, name) => [
                  `${Number(value).toLocaleString()} m D+`,
                  name === 'cumulativePlannedElevationM'
                    ? 'Kế hoạch D+ tích luỹ'
                    : 'Thực tế D+ tích luỹ',
                ]}
                labelFormatter={(label) => `Tuần ${label}`}
              />
              <ReferenceLine
                x={currentLabel}
                stroke="#14191F"
                strokeDasharray="3 3"
                label={{
                  value: 'Hiện tại',
                  position: 'insideTopRight',
                  fill: '#14191F',
                  fontSize: 10,
                }}
              />
              <Area
                type="monotone"
                dataKey="cumulativePlannedElevationM"
                stroke="#64748B"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="transparent"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="cumulativeActualElevationM"
                stroke="#15803D"
                strokeWidth={2.8}
                fill="url(#actualElevGrad)"
                connectNulls={false}
                dot={{ r: 3, fill: '#15803D', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#15803D' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
