'use client';

import React, { useRef, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  CloudRain,
  FileUp,
  Mountain,
  Thermometer,
  Wind,
  CheckCircle2,
  Droplets,
  Sparkles,
} from 'lucide-react';
import { Race } from '@/types';
import { createSampleVmmGpxXml, parseGpxXml } from '@/lib/gpx-parser';
import { useBlazzie } from '@/context/BlazzieContext';

interface GpxAnalyzerProps {
  race: Race;
}

export function GpxAnalyzer({ race }: GpxAnalyzerProps) {
  const { updateRaceGpx } = useBlazzie();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploadStatus(null);

    try {
      const text = await file.text();
      const parsed = parseGpxXml(text, file.name);
      updateRaceGpx(race.id, parsed);
      setUploadStatus(
        `Đã phân tích "${file.name}": ${parsed.distanceKm} km · +${parsed.elevationGainM.toLocaleString()}m D+ · Đỉnh ${parsed.maxAltitudeM}m.`
      );
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Không thể đọc file GPX. Vui lòng kiểm tra định dạng.'
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleLoadSampleGpx = () => {
    setUploadError(null);
    const sampleXml = createSampleVmmGpxXml();
    const parsed = parseGpxXml(sampleXml, 'vmm-100m-2026-ridge-sample.gpx');
    updateRaceGpx(race.id, parsed);
    setUploadStatus(
      `Đã parse GPX mẫu "${parsed.fileName}": ${parsed.distanceKm} km · +${parsed.elevationGainM.toLocaleString()}m D+ / -${parsed.elevationLossM.toLocaleString()}m D-.`
    );
  };

  return (
    <section className="bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C] font-bold flex items-center gap-1.5">
            <Mountain className="w-4 h-4" />
            Phân tích Route & File GPX
          </div>
          <p className="text-xs text-[#64748B] mt-0.5">
            File đang dùng:{' '}
            <span className="font-mono text-[#14191F] font-semibold">
              {race.gpxFileName ?? 'Chưa có file GPX'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".gpx,application/gpx+xml,text/xml"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            id="btn-upload-gpx"
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14191F] hover:bg-[#262F39] text-white text-xs font-bold transition-colors"
          >
            <FileUp className="w-3.5 h-3.5" />
            Upload .GPX
          </button>
          <button
            id="btn-sample-gpx"
            type="button"
            onClick={handleLoadSampleGpx}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F3EE] hover:bg-[#E2DFD6] border border-[#E2DFD6] text-[#14191F] text-xs font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
            Test parse GPX mẫu
          </button>
        </div>
      </div>

      {uploadStatus && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{uploadStatus}</span>
        </div>
      )}

      {uploadError && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
          {uploadError}
        </div>
      )}

      {/* Telemetry Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl bg-[#F4F3EE] p-3">
          <div className="text-[11px] font-mono text-[#64748B]">Tổng quãng đường</div>
          <div className="mt-0.5 text-lg font-extrabold font-mono tabular-nums text-[#14191F]">
            {race.distanceKm} km
          </div>
        </div>
        <div className="rounded-xl bg-[#F4F3EE] p-3">
          <div className="text-[11px] font-mono text-[#64748B]">Tổng leo (D+)</div>
          <div className="mt-0.5 text-lg font-extrabold font-mono tabular-nums text-[#15803D]">
            +{race.elevationGainM.toLocaleString()} m
          </div>
        </div>
        <div className="rounded-xl bg-[#F4F3EE] p-3">
          <div className="text-[11px] font-mono text-[#64748B]">Tổng đổ (D-)</div>
          <div className="mt-0.5 text-lg font-extrabold font-mono tabular-nums text-[#EA580C]">
            -{race.elevationLossM.toLocaleString()} m
          </div>
        </div>
        <div className="rounded-xl bg-[#F4F3EE] p-3">
          <div className="text-[11px] font-mono text-[#64748B]">Đỉnh cao / Cut-off</div>
          <div className="mt-0.5 text-lg font-extrabold font-mono tabular-nums text-[#14191F]">
            {race.maxAltitudeM}m · {race.cutoffHours}h
          </div>
        </div>
      </div>

      {/* Elevation Profile Chart */}
      <div>
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
          <span className="font-bold text-[#14191F]">Biểu đồ độ cao (Elevation Profile)</span>
          <span className="font-mono text-[11px]">Trục ngang: km · Trục dọc: độ cao (m)</span>
        </div>
        <div className="h-56 w-full bg-[#FAF9F6] rounded-xl border border-[#ECEAE3] p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={race.gpxProfile}
              margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gpxElevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14191F" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#14191F" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD6" vertical={false} />
              <XAxis
                dataKey="distanceKm"
                tick={{ fontSize: 11, fill: '#64748B' }}
                tickFormatter={(v) => `${v}k`}
                axisLine={{ stroke: '#E2DFD6' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#64748B' }}
                tickFormatter={(v) => `${v}m`}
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
                formatter={(value) => [`${Number(value).toLocaleString()} m`, 'Độ cao']}
                labelFormatter={(label, payload) => {
                  const cp = payload?.[0]?.payload?.checkpoint;
                  return cp ? `KM ${label} · ${cp}` : `KM ${label}`;
                }}
              />
              <Area
                type="monotone"
                dataKey="elevationM"
                stroke="#EA580C"
                strokeWidth={2.4}
                fill="url(#gpxElevGrad)"
                dot={{ r: 2.5, fill: '#14191F', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#EA580C' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Terrain & Characteristic Weather */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* Terrain Breakdown */}
        <div className="rounded-xl bg-[#F9F8F5] border border-[#E2DFD6] p-4 space-y-3">
          <div className="text-xs font-extrabold text-[#14191F]">Đặc điểm địa hình</div>
          <p className="text-xs text-[#4B5563] leading-relaxed">{race.terrainSummary}</p>

          <div className="space-y-1.5">
            <div className="h-2.5 rounded-full overflow-hidden flex bg-[#E2DFD6]">
              <div
                style={{ width: `${race.terrainBreakdown.singletrackPct}%` }}
                className="bg-[#15803D]"
                title="Singletrack"
              />
              <div
                style={{ width: `${race.terrainBreakdown.technicalRockMudPct}%` }}
                className="bg-[#EA580C]"
                title="Đá & Bùn kỹ thuật"
              />
              <div
                style={{ width: `${race.terrainBreakdown.fireRoadPct}%` }}
                className="bg-[#B45309]"
                title="Đường đất rộng"
              />
              <div
                style={{ width: `${race.terrainBreakdown.pavedPct}%` }}
                className="bg-[#64748B]"
                title="Nhựa/Bê tông"
              />
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono text-[#4B5563]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                Singletrack {race.terrainBreakdown.singletrackPct}%
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                Đá/Bùn {race.terrainBreakdown.technicalRockMudPct}%
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#B45309]" />
                Fire road {race.terrainBreakdown.fireRoadPct}%
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#64748B]" />
                Nhựa {race.terrainBreakdown.pavedPct}%
              </span>
            </div>
          </div>
        </div>

        {/* Weather Profile */}
        <div className="rounded-xl bg-[#F9F8F5] border border-[#E2DFD6] p-4 space-y-3">
          <div className="text-xs font-extrabold text-[#14191F]">
            Thời tiết đặc trưng mùa giải
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white rounded-lg p-2.5 border border-[#E2DFD6] flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-[#EA580C] shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-[#64748B]">Ngày / Đêm</div>
                <div className="font-mono font-bold text-[#14191F]">
                  {race.weather.dayTempRangeC} / {race.weather.nightTempRangeC}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-2.5 border border-[#E2DFD6] flex items-center gap-2">
              <CloudRain className="w-4 h-4 text-sky-600 shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-[#64748B]">Xác suất mưa</div>
                <div className="font-mono font-bold text-[#14191F]">
                  {race.weather.rainProbabilityPct}%
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-2.5 border border-[#E2DFD6] flex items-center gap-2">
              <Droplets className="w-4 h-4 text-teal-600 shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-[#64748B]">Độ ẩm TB</div>
                <div className="font-mono font-bold text-[#14191F]">
                  {race.weather.humidityPct}%
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-2.5 border border-[#E2DFD6] flex items-center gap-2">
              <Wind className="w-4 h-4 text-[#475569] shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-[#64748B]">Gió sống núi</div>
                <div className="font-mono font-bold text-[#14191F]">
                  {race.weather.windExposure}
                </div>
              </div>
            </div>
          </div>
          <p className="text-xs text-[#4B5563] leading-relaxed">{race.weather.summary}</p>
        </div>
      </div>
    </section>
  );
}
