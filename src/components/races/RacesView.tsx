'use client';

import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flag,
  MapPin,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useBlazzie } from '@/context/BlazzieContext';
import { computeRaceVerdict } from '@/lib/review-parser';
import { GpxAnalyzer } from './GpxAnalyzer';
import { ReviewParserPanel } from './ReviewParserPanel';

export function RacesView() {
  const { races, targetRace, setTargetRace, setActiveTab } = useBlazzie();
  const [selectedRaceId, setSelectedRaceId] = useState<string>(targetRace.id);

  const selectedRace = useMemo(
    () => races.find((r) => r.id === selectedRaceId) ?? targetRace,
    [races, selectedRaceId, targetRace]
  );

  const verdict = useMemo(() => computeRaceVerdict(selectedRace), [selectedRace]);

  const handleSetAsTarget = () => {
    setTargetRace(selectedRace.id);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#EA580C] font-bold">
            Races · Mình sắp đối mặt với cái gì?
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14191F] mt-1">
            Giải đấu mục tiêu 100 Mile
          </h1>
          <p className="text-sm text-[#4B5563] mt-1">
            Phân tích địa hình GPX, thời tiết & review theo năm để làm căn cứ cho toàn bộ
            giáo án và Dashboard.
          </p>
        </div>
      </header>

      {/* ================= RACE DIRECTORY SELECTOR ================= */}
      <section aria-label="Danh sách giải đấu 100M" className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {races.map((race) => {
          const isSelected = race.id === selectedRace.id;
          return (
            <button
              key={race.id}
              id={`race-card-${race.id}`}
              type="button"
              onClick={() => setSelectedRaceId(race.id)}
              className={`text-left rounded-2xl p-4 border transition-all ${
                isSelected
                  ? 'bg-[#14191F] text-white border-[#14191F] shadow-sm'
                  : 'bg-white text-[#14191F] border-[#E2DFD6] hover:border-[#EA580C]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                    isSelected ? 'text-[#FB923C]' : 'text-[#64748B]'
                  }`}
                >
                  {race.raceDate} · ITRA {race.itraPoints}
                </span>
                {race.isTarget && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EA580C] text-white text-[10px] font-mono font-bold">
                    <Flag className="w-2.5 h-2.5" />
                    MỤC TIÊU
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-base font-extrabold leading-snug">
                {race.shortName}
              </div>
              <div
                className={`mt-1 text-xs flex items-center gap-1 ${
                  isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{race.location}</span>
              </div>
              <div
                className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs font-mono tabular-nums ${
                  isSelected
                    ? 'border-white/10 text-[#E2E8F0]'
                    : 'border-[#ECEAE3] text-[#4B5563]'
                }`}
              >
                <span>{race.distanceKm} km</span>
                <span>+{race.elevationGainM.toLocaleString()}m D+</span>
                <span>{race.reviews.length} review</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* ================= SELECTED RACE DETAIL HEADER + SET TARGET CTA ================= */}
      <section className="topo-banner rounded-2xl text-white p-5 sm:p-6 border border-[#242C35] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#CBD5E1]">
              <span className="px-2 py-0.5 rounded bg-white/10">{selectedRace.country}</span>
              <span>{selectedRace.location}</span>
              <span>•</span>
              <span>Race Day: {selectedRace.raceDate}</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-white">
              {selectedRace.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {selectedRace.isTarget ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                Đang là Race mục tiêu
              </div>
            ) : (
              <button
                id="btn-set-target-race"
                type="button"
                onClick={handleSetAsTarget}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors shadow-xs"
              >
                <Target className="w-4 h-4" />
                Đặt làm mục tiêu (Set as Target Race)
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
            >
              Xem trên Dashboard
            </button>
          </div>
        </div>

        {/* ================= AI RACE VERDICT (GPX + WEATHER + RECENCY-WEIGHTED REVIEWS) ================= */}
        <div className="rounded-2xl bg-[#1E252D] border border-[#2F3A47] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FB923C] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                AI Race Verdict — Kết luận tổng hợp
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">{verdict.recencyWeightSummary}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-[#94A3B8]">
                  Độ khó tổng thể
                </div>
                <div className="text-xs font-bold text-[#FB923C]">{verdict.difficultyTier}</div>
              </div>
              <div className="w-14 h-14 rounded-xl bg-[#14191F] border border-[#EA580C]/50 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold font-mono text-white tabular-nums leading-none">
                  {verdict.overallDifficultyScore}
                </span>
                <span className="text-[9px] font-mono text-[#94A3B8]">/100</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#E2E8F0] leading-relaxed">{verdict.verdictSummary}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-[#14191F]/70 border border-white/10 p-3.5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#FB923C]" />
                Thách thức lớn nhất của cung đường
              </div>
              <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                {verdict.dominantChallenges.map((item, idx) => (
                  <li key={idx} className="leading-snug">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#14191F]/70 border border-white/10 p-3.5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Ưu tiên truyền vào giáo án (Tab Training)
              </div>
              <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                {verdict.trainingPriorities.map((item, idx) => (
                  <li key={idx} className="leading-snug">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GPX ANALYZER ================= */}
      <GpxAnalyzer key={`gpx-${selectedRace.id}`} race={selectedRace} />

      {/* ================= MANUAL REVIEW PARSER ================= */}
      <ReviewParserPanel key={`rev-${selectedRace.id}`} race={selectedRace} />
    </div>
  );
}
