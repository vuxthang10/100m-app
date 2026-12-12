'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  CalendarPlus,
  CheckCircle2,
  Dumbbell,
  HeartPulse,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { ANATOMY_ZONES, RED_FLAG_DEFINITIONS } from '@/data/mock-anatomy';
import { MuscleGroupId, RedFlagCode } from '@/types';
import { useBlazzie } from '@/context/BlazzieContext';

type AnatomySubTab = 'strength' | 'recovery' | 'injuries';

export function AnatomyMapPanel() {
  const {
    selectedMuscleId,
    setSelectedMuscleId,
    injuries,
    addInjuryLog,
    resolveInjuryLog,
    applyInjuryDeload,
    addWorkoutToPlan,
    selectedWeek,
    plan,
  } = useBlazzie();

  const [bodyView, setBodyView] = useState<'front' | 'back'>('front');
  const [subTab, setSubTab] = useState<AnatomySubTab>('strength');
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  // Injury symptom logging form state (Strictly non-diagnostic!)
  const [side, setSide] = useState<'Trái' | 'Phải' | 'Cả hai' | 'Trung tâm'>('Trái');
  const [painLevel, setPainLevel] = useState<number>(5);
  const [durationDays, setDurationDays] = useState<number>(2);
  const [symptomText, setSymptomText] = useState<string>('');
  const [selectedRedFlags, setSelectedRedFlags] = useState<RedFlagCode[]>([]);

  const selectedZone = useMemo(
    () => ANATOMY_ZONES.find((z) => z.id === selectedMuscleId) ?? ANATOMY_ZONES[0],
    [selectedMuscleId]
  );

  const activeInjuryMuscleIds = useMemo(
    () => new Set(injuries.filter((i) => i.status === 'Active').map((i) => i.muscleGroupId)),
    [injuries]
  );

  const zoneInjuries = useMemo(
    () => injuries.filter((i) => i.muscleGroupId === selectedMuscleId),
    [injuries, selectedMuscleId]
  );

  const toggleRedFlag = (code: RedFlagCode) => {
    setSelectedRedFlags((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSelectMuscle = (id: MuscleGroupId) => {
    setSelectedMuscleId(id);
    const zone = ANATOMY_ZONES.find((z) => z.id === id);
    if (zone && zone.view !== 'both') {
      setBodyView(zone.view);
    }
  };

  const handleLogInjury = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptomText.trim()) return;
    const hasRedFlag = selectedRedFlags.length > 0;
    const recommendedDeloadPct =
      hasRedFlag || painLevel >= 7 ? 35 : painLevel >= 5 ? 25 : 15;

    addInjuryLog({
      muscleGroupId: selectedMuscleId,
      side,
      painLevel,
      durationDays,
      symptomDescription: symptomText.trim(),
      redFlags: selectedRedFlags,
      status: 'Active',
      recommendedDeloadPct,
    });

    setSymptomText('');
    setSelectedRedFlags([]);
  };

  const handleQuickAddStrength = (exerciseName: string, isHeavyLeg: boolean, intensity: 'Low' | 'Moderate' | 'High') => {
    const uniqueSuffix =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().slice(0, 8)
        : `${selectedZone.id}-${plan.workouts.length + 1}`;
    addWorkoutToPlan({
      id: `anat-${uniqueSuffix}`,
      weekNumber: selectedWeek,
      dayOfWeek: 'Thu',
      date: '2026-12-10',
      title: `Bổ trợ ${selectedZone.nameVi}: ${exerciseName}`,
      category: 'Strength',
      status: 'Suggested',
      intensity,
      phase: plan.currentPhase,
      plannedDistanceKm: 0,
      plannedElevationGainM: 0,
      plannedDurationMin: 25,
      targetMuscles: [selectedZone.id],
      isHeavyLegStrength: isHeavyLeg,
      description: `Bài bổ trợ chọn từ Sơ đồ Giải phẫu Blazzie cho nhóm cơ ${selectedZone.nameVi}.`,
      coachingCue: 'Ưu tiên kiểm soát kỹ thuật trước khi tăng tải.',
      aiReason: `Bù đắp sức mạnh cho vùng ${selectedZone.nameVi} theo yêu cầu chạy trail 100M.`,
    });
    setAddedFeedback(`Đã thêm "${exerciseName}" vào Thứ 5 (trạng thái Đề xuất).`);
    setTimeout(() => setAddedFeedback(null), 3500);
  };

  const getHotspotFill = (id: MuscleGroupId) => {
    if (selectedMuscleId === id) return '#EA580C';
    if (activeInjuryMuscleIds.has(id)) return '#DC2626';
    return '#475569';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* ================= LEFT: INTERACTIVE SVG ANATOMY FIGURE ================= */}
      <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-extrabold text-[#14191F]">
              Sơ đồ Giải phẫu Trail
            </h2>
            <p className="text-xs text-[#64748B]">
              Chạm trực tiếp vào vùng cơ để xem bài bổ trợ, giãn cơ hoặc ghi nhận đau
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-[#F4F3EE] p-1 border border-[#E2DFD6]">
            <button
              id="btn-anatomy-front"
              type="button"
              onClick={() => setBodyView('front')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                bodyView === 'front'
                  ? 'bg-[#14191F] text-white'
                  : 'text-[#64748B] hover:text-[#14191F]'
              }`}
            >
              Mặt trước
            </button>
            <button
              id="btn-anatomy-back"
              type="button"
              onClick={() => setBodyView('back')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                bodyView === 'back'
                  ? 'bg-[#14191F] text-white'
                  : 'text-[#64748B] hover:text-[#14191F]'
              }`}
            >
              Mặt sau
            </button>
          </div>
        </div>

        {/* Interactive Body Map SVG */}
        <div className="relative bg-[#F9F8F5] rounded-2xl border border-[#ECEAE3] py-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 240 430"
            className="w-56 sm:w-60 h-auto select-none"
            role="img"
            aria-label={`Sơ đồ cơ thể mặt ${bodyView === 'front' ? 'trước' : 'sau'}`}
          >
            {/* Base silhouette */}
            <g fill="#E2DFD6" stroke="#94A3B8" strokeWidth="1.5">
              {/* Head & Neck */}
              <circle cx="120" cy="36" r="21" />
              <rect x="111" y="56" width="18" height="14" rx="4" />
              {/* Torso & Shoulders */}
              <path d="M74 78 Q120 68 166 78 L156 178 Q120 188 84 178 Z" />
              {/* Arms */}
              <path d="M74 80 L48 156 L58 214 L70 212 L64 158 L84 102 Z" />
              <path d="M166 80 L192 156 L182 214 L170 212 L176 158 L156 102 Z" />
              {/* Legs silhouette */}
              <path d="M85 178 L116 178 L112 296 L106 386 L86 386 L84 294 Z" />
              <path d="M124 178 L155 178 L156 294 L154 386 L134 386 L128 296 Z" />
              {/* Feet */}
              <ellipse cx="94" cy="398" rx="14" ry="8" />
              <ellipse cx="146" cy="398" rx="14" ry="8" />
            </g>

            {bodyView === 'front' ? (
              <>
                {/* Core */}
                <rect
                  x="96"
                  y="112"
                  width="48"
                  height="52"
                  rx="12"
                  fill={getHotspotFill('core')}
                  fillOpacity="0.82"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('core')}
                />
                {/* Hips / Hip Flexors */}
                <ellipse
                  cx="95"
                  cy="178"
                  rx="14"
                  ry="11"
                  fill={getHotspotFill('hips')}
                  fillOpacity="0.85"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('hips')}
                />
                <ellipse
                  cx="145"
                  cy="178"
                  rx="14"
                  ry="11"
                  fill={getHotspotFill('hips')}
                  fillOpacity="0.85"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('hips')}
                />
                {/* Quads */}
                <rect
                  x="86"
                  y="196"
                  width="26"
                  height="64"
                  rx="12"
                  fill={getHotspotFill('quads')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('quads')}
                />
                <rect
                  x="128"
                  y="196"
                  width="26"
                  height="64"
                  rx="12"
                  fill={getHotspotFill('quads')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('quads')}
                />
                {/* Knees */}
                <circle
                  cx="99"
                  cy="278"
                  r="13"
                  fill={getHotspotFill('knees')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('knees')}
                />
                <circle
                  cx="141"
                  cy="278"
                  r="13"
                  fill={getHotspotFill('knees')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('knees')}
                />
                {/* Ankles */}
                <circle
                  cx="96"
                  cy="378"
                  r="12"
                  fill={getHotspotFill('ankles')}
                  fillOpacity="0.9"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('ankles')}
                />
                <circle
                  cx="144"
                  cy="378"
                  r="12"
                  fill={getHotspotFill('ankles')}
                  fillOpacity="0.9"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('ankles')}
                />
              </>
            ) : (
              <>
                {/* Lower Back / Core */}
                <rect
                  x="95"
                  y="122"
                  width="50"
                  height="38"
                  rx="10"
                  fill={getHotspotFill('core')}
                  fillOpacity="0.85"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('core')}
                />
                {/* Glutes */}
                <ellipse
                  cx="102"
                  cy="182"
                  rx="18"
                  ry="19"
                  fill={getHotspotFill('glutes')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('glutes')}
                />
                <ellipse
                  cx="138"
                  cy="182"
                  rx="18"
                  ry="19"
                  fill={getHotspotFill('glutes')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('glutes')}
                />
                {/* Hamstrings */}
                <rect
                  x="86"
                  y="206"
                  width="26"
                  height="64"
                  rx="12"
                  fill={getHotspotFill('hamstrings')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('hamstrings')}
                />
                <rect
                  x="128"
                  y="206"
                  width="26"
                  height="64"
                  rx="12"
                  fill={getHotspotFill('hamstrings')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('hamstrings')}
                />
                {/* Calves */}
                <ellipse
                  cx="97"
                  cy="322"
                  rx="14"
                  ry="32"
                  fill={getHotspotFill('calves')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('calves')}
                />
                <ellipse
                  cx="143"
                  cy="322"
                  rx="14"
                  ry="32"
                  fill={getHotspotFill('calves')}
                  fillOpacity="0.88"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('calves')}
                />
                {/* Achilles / Ankles */}
                <rect
                  x="88"
                  y="362"
                  width="16"
                  height="26"
                  rx="7"
                  fill={getHotspotFill('ankles')}
                  fillOpacity="0.92"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('ankles')}
                />
                <rect
                  x="136"
                  y="362"
                  width="16"
                  height="26"
                  rx="7"
                  fill={getHotspotFill('ankles')}
                  fillOpacity="0.92"
                  className="cursor-pointer transition-all hover:opacity-100"
                  onClick={() => handleSelectMuscle('ankles')}
                />
              </>
            )}
          </svg>

          <div className="flex items-center gap-4 text-[11px] font-mono text-[#64748B] mt-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C]" />
              Đang chọn
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
              Có đau/chấn thương
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#475569]" />
              Bình thường
            </span>
          </div>
        </div>

        {/* Quick Muscle Pills (accessible on mobile & desktop) */}
        <div className="mt-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mb-2">
            Chọn nhanh nhóm cơ ({ANATOMY_ZONES.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ANATOMY_ZONES.map((zone) => {
              const isSelected = zone.id === selectedMuscleId;
              const hasActiveInjury = activeInjuryMuscleIds.has(zone.id);
              return (
                <button
                  key={zone.id}
                  id={`muscle-pill-${zone.id}`}
                  type="button"
                  onClick={() => handleSelectMuscle(zone.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#EA580C] text-white'
                      : hasActiveInjury
                      ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                      : 'bg-[#F4F3EE] text-[#334155] hover:bg-[#E2DFD6]'
                  }`}
                >
                  {hasActiveInjury && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-red-600'
                      }`}
                    />
                  )}
                  {zone.nameVi.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= RIGHT: 3 SUB-TABS PANEL (STRENGTH / RECOVERY / INJURIES) ================= */}
      <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs flex flex-col">
        <div className="pb-4 border-b border-[#ECEAE3]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#EA580C] font-bold">
                {selectedZone.nameEn}
              </span>
              <h3 className="text-xl font-extrabold text-[#14191F]">
                {selectedZone.nameVi}
              </h3>
            </div>
            {activeInjuryMuscleIds.has(selectedZone.id) && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <ShieldAlert className="w-3.5 h-3.5" />
                Đang ghi nhận triệu chứng đau
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
            {selectedZone.trailRole}
          </p>
        </div>

        {/* 3 Sub-tabs */}
        <div className="mt-4 grid grid-cols-3 gap-2 bg-[#F4F3EE] p-1 rounded-xl">
          <button
            id="anatomy-subtab-strength"
            type="button"
            onClick={() => setSubTab('strength')}
            className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              subTab === 'strength'
                ? 'bg-white text-[#14191F] shadow-xs'
                : 'text-[#64748B] hover:text-[#14191F]'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5 text-[#EA580C]" />
            Bổ trợ ({selectedZone.strengthExercises.length})
          </button>
          <button
            id="anatomy-subtab-recovery"
            type="button"
            onClick={() => setSubTab('recovery')}
            className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              subTab === 'recovery'
                ? 'bg-white text-[#14191F] shadow-xs'
                : 'text-[#64748B] hover:text-[#14191F]'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5 text-[#15803D]" />
            Phục hồi ({selectedZone.recoveryStretches.length})
          </button>
          <button
            id="anatomy-subtab-injuries"
            type="button"
            onClick={() => setSubTab('injuries')}
            className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              subTab === 'injuries'
                ? 'bg-white text-[#14191F] shadow-xs'
                : 'text-[#64748B] hover:text-[#14191F]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
            Chấn thương ({zoneInjuries.filter((i) => i.status === 'Active').length})
          </button>
        </div>

        {addedFeedback && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {addedFeedback}
          </div>
        )}

        {/* SUB-TAB 1: STRENGTH */}
        {subTab === 'strength' && (
          <div className="mt-4 space-y-3">
            {selectedZone.strengthExercises.map((ex) => (
              <div
                key={ex.id}
                className="rounded-xl border border-[#E2DFD6] p-4 bg-[#FAF9F6] space-y-2"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#14191F]">{ex.name}</h4>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
                      <span>{ex.setsReps}</span>
                      <span>•</span>
                      <span>{ex.equipment}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {ex.isHeavyLeg && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-800">
                        Heavy Leg
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white border border-[#E2DFD6] text-[#334155]">
                      {ex.intensity}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">{ex.trailBenefit}</p>
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickAddStrength(ex.name, ex.isHeavyLeg, ex.intensity)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14191F] hover:bg-[#262F39] text-white text-xs font-bold transition-colors"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    Đề xuất vào lịch tuần {selectedWeek}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SUB-TAB 2: RECOVERY */}
        {subTab === 'recovery' && (
          <div className="mt-4 space-y-3">
            {selectedZone.recoveryStretches.map((st) => (
              <div
                key={st.id}
                className="rounded-xl border border-[#E2DFD6] p-4 bg-[#FAF9F6] space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#14191F]">{st.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {st.duration}
                    </span>
                    <span className="text-[11px] font-mono text-[#64748B]">{st.timing}</span>
                  </div>
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">{st.instruction}</p>
              </div>
            ))}
          </div>
        )}

        {/* SUB-TAB 3: INJURIES (STRICT SAFETY INVARIANT — NO MEDICAL DIAGNOSIS) */}
        {subTab === 'injuries' && (
          <div className="mt-4 space-y-4">
            {/* Mandatory Non-Diagnosis Safety Notice */}
            <div className="rounded-xl bg-[#14191F] text-white p-3.5 flex items-start gap-2.5">
              <Stethoscope className="w-5 h-5 text-[#FB923C] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-[#E2E8F0]">
                <strong className="text-white">Nguyên tắc an toàn y tế của Blazzie:</strong>{' '}
                Hệ thống <strong>chỉ ghi nhận triệu chứng, mức độ đau và thời gian</strong>{' '}
                để cảnh báo dấu hiệu nguy hiểm (Red Flags) và gợi ý giảm tải giáo án.{' '}
                <strong className="text-[#FB923C]">
                  Blazzie TUYỆT ĐỐI KHÔNG đưa ra chẩn đoán y khoa.
                </strong>
              </div>
            </div>

            {/* Existing Logs for this muscle zone */}
            {zoneInjuries.length > 0 && (
              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  Nhật ký triệu chứng vùng {selectedZone.nameVi}
                </div>
                {zoneInjuries.map((inj) => (
                  <div
                    key={inj.id}
                    className={`rounded-xl p-3.5 border space-y-2 ${
                      inj.status === 'Active'
                        ? 'bg-red-50/70 border-red-200'
                        : 'bg-[#F9F8F5] border-[#E2DFD6] opacity-75'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#14191F]">
                        <span>Bên: {inj.side}</span>
                        <span>•</span>
                        <span className="font-mono text-red-700">
                          Mức đau: {inj.painLevel}/10
                        </span>
                        <span>•</span>
                        <span className="font-mono">Kéo dài: {inj.durationDays} ngày</span>
                      </div>
                      {inj.status === 'Active' ? (
                        <button
                          type="button"
                          onClick={() => resolveInjuryLog(inj.id)}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                        >
                          Đánh dấu hết đau
                        </button>
                      ) : (
                        <span className="text-[11px] font-mono text-emerald-700 font-bold">
                          Đã ổn định
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#334155] leading-relaxed">
                      {inj.symptomDescription}
                    </p>
                    {inj.redFlags.length > 0 && (
                      <div className="rounded-lg bg-red-600 text-white p-2.5 text-xs flex items-start gap-2">
                        <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                          <strong>Có {inj.redFlags.length} dấu hiệu Red Flag!</strong> Ngừng
                          chạy cường độ cao và đi khám bác sĩ y học thể thao / vật lý trị liệu
                          sớm nhất có thể.
                        </div>
                      </div>
                    )}
                    {inj.status === 'Active' && (
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] font-semibold text-red-800">
                          Gợi ý an toàn: Giảm tải -{inj.recommendedDeloadPct}% tuần hiện tại
                        </span>
                        <button
                          type="button"
                          onClick={() => applyInjuryDeload(inj.recommendedDeloadPct)}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white"
                        >
                          Áp dụng giảm tải -{inj.recommendedDeloadPct}%
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Symptom Recording Form */}
            <form
              onSubmit={handleLogInjury}
              className="rounded-xl border border-[#E2DFD6] p-4 bg-[#FAF9F6] space-y-3.5"
            >
              <div className="text-xs font-extrabold text-[#14191F]">
                Ghi nhận triệu chứng mới tại {selectedZone.nameVi}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-[11px] font-semibold text-[#4B5563]">Vị trí bên</span>
                  <select
                    value={side}
                    onChange={(e) =>
                      setSide(e.target.value as 'Trái' | 'Phải' | 'Cả hai' | 'Trung tâm')
                    }
                    className="mt-1 w-full rounded-lg border border-[#C9C5B9] bg-white px-2.5 py-2 text-xs font-semibold"
                  >
                    <option value="Trái">Trái</option>
                    <option value="Phải">Phải</option>
                    <option value="Cả hai">Cả hai</option>
                    <option value="Trung tâm">Trung tâm</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold text-[#4B5563]">
                    Mức độ đau:{' '}
                    <strong className="font-mono text-red-700">{painLevel}/10</strong>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={painLevel}
                    onChange={(e) => setPainLevel(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#EA580C]"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold text-[#4B5563]">
                    Thời gian xuất hiện (ngày)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-lg border border-[#C9C5B9] bg-white px-2.5 py-2 text-xs font-mono font-bold"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[11px] font-semibold text-[#4B5563]">
                  Mô tả triệu chứng thực tế (không tự chẩn đoán)
                </span>
                <textarea
                  rows={2}
                  required
                  value={symptomText}
                  onChange={(e) => setSymptomText(e.target.value)}
                  placeholder="VD: Căng tức khi bước xuống cầu thang hoặc sau km 15 đổ dốc..."
                  className="mt-1 w-full rounded-lg border border-[#C9C5B9] bg-white px-3 py-2 text-xs text-[#14191F] focus:outline-none focus:border-[#EA580C]"
                />
              </label>

              {/* Red Flags Safety Checklist */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-red-800">
                  Kiểm tra dấu hiệu nguy hiểm (Red Flags — nếu có cần đi khám bác sĩ):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {RED_FLAG_DEFINITIONS.map((rf) => {
                    const checked = selectedRedFlags.includes(rf.code);
                    return (
                      <label
                        key={rf.code}
                        className={`flex items-start gap-2 p-2 rounded-lg border text-[11px] cursor-pointer transition-colors ${
                          checked
                            ? 'bg-red-50 border-red-300 text-red-900 font-semibold'
                            : 'bg-white border-[#E2DFD6] text-[#4B5563] hover:bg-[#F4F3EE]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRedFlag(rf.code)}
                          className="mt-0.5 accent-red-600"
                        />
                        <span>{rf.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {selectedRedFlags.length > 0 && (
                <div className="rounded-lg bg-red-600 text-white p-3 text-xs leading-relaxed">
                  <strong>CẢNH BÁO RED FLAG:</strong> Bạn đang chọn dấu hiệu cần đánh giá y
                  tế trực tiếp. Hãy tạm dừng các buổi chạy nặng và đặt lịch khám bác sĩ thể
                  thao.
                </div>
              )}

              <div className="flex justify-end">
                <button
                  id="btn-submit-injury-log"
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                >
                  Lưu triệu chứng & Cập nhật cảnh báo
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
