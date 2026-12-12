'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarPlus,
  Link2,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { DayOfWeek } from '@/types';
import { AnalyzedExternalWorkout } from '@/lib/workout-analyzer';
import { MUSCLE_LABELS_VI } from '@/lib/scheduling-rules';
import { useBlazzie } from '@/context/BlazzieContext';

interface ExternalWorkoutModalProps {
  onClose: () => void;
}

const SAMPLE_EXTERNAL_WORKOUTS = [
  {
    label: 'Bài tập chân lệch tâm (YouTube/Blog)',
    text: 'Trail Downhill Quad Armor (45 phút): 4x10 Heavy Bulgarian Split Squat, 4x12 Eccentric Step-down 4s chậm, 3x15 Single-leg Calf Raise trên bậc. Mục tiêu chống cháy cơ đùi trước khi đổ dốc giải 100M.',
  },
  {
    label: 'Bài leo dốc Vert Repeats (Link)',
    text: 'https://trailrunnermag.com/training/100-mile-power-hiking-vert-session — 16km, 1100m D+ leo dốc gắt với gậy, tập trung cơ mông, bắp chân và core trong 120 phút.',
  },
];

export function ExternalWorkoutModal({ onClose }: ExternalWorkoutModalProps) {
  const { selectedWeek, plan, addWorkoutToPlan } = useBlazzie();
  const [rawInput, setRawInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalyzedExternalWorkout | null>(null);
  const [targetDay, setTargetDay] = useState<DayOfWeek>('Thu');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!rawInput.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      let analyzed: AnalyzedExternalWorkout | null = null;
      try {
        const res = await fetch('/api/ai/analyze-workout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input: rawInput }),
        });
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          analyzed = data.analysis;
        }
      } catch {
        // Fallback below
      }

      if (!analyzed) {
        const { analyzeExternalWorkoutInput } = await import('@/lib/workout-analyzer');
        analyzed = analyzeExternalWorkoutInput(rawInput);
      }

      setAnalysis(analyzed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi phân tích bài tập');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddToCalendar = () => {
    if (!analysis) return;
    addWorkoutToPlan({
      id: `ext-${Date.now()}`,
      weekNumber: selectedWeek,
      dayOfWeek: targetDay,
      date: '2026-12-10',
      title: analysis.suggestedTitle,
      category: analysis.suggestedCategory,
      status: 'Suggested', // Mandatory Human-in-the-loop
      intensity: analysis.tags.intensity,
      phase: plan.currentPhase,
      plannedDistanceKm: analysis.estimatedDistanceKm,
      plannedElevationGainM: analysis.estimatedElevationM,
      plannedDurationMin: analysis.estimatedDurationMin,
      targetMuscles: analysis.tags.muscleGroups,
      isHeavyLegStrength: analysis.isHeavyLegStrength,
      description: rawInput.trim(),
      coachingCue: `Mục tiêu: ${analysis.tags.goal}. Kiểm tra phù hợp với giai đoạn ${plan.currentPhase}.`,
      aiReason: analysis.tags.confidenceNote,
      externalSource: /^https?:\/\//i.test(rawInput.trim())
        ? rawInput.trim()
        : 'Người dùng dán thủ công',
      externalTags: analysis.tags,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nhập bài tập từ bên ngoài"
      className="fixed inset-0 z-50 bg-[#14191F]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-white w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl border border-[#E2DFD6] shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="bg-[#14191F] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#FB923C] flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" />
              External Workout Importer
            </div>
            <h2 className="text-lg font-extrabold mt-0.5">
              Nhập bài tập từ bên ngoài & Gắn 4 Tag AI
            </h2>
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

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#14191F]">
              Dán link hoặc nội dung bài tập bạn tìm được trên mạng
            </label>
            <textarea
              id="external-workout-input"
              rows={4}
              value={rawInput}
              onChange={(e) => {
                setRawInput(e.target.value);
                setAnalysis(null);
              }}
              placeholder="VD: Dán link bài tập chạy trail/bổ trợ hoặc mô tả các hiệp tập, cự ly, độ dốc..."
              className="w-full rounded-xl border border-[#C9C5B9] px-3.5 py-2.5 text-sm text-[#14191F] focus:outline-none focus:border-[#EA580C]"
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-[#64748B]">Thử nhanh mẫu:</span>
              {SAMPLE_EXTERNAL_WORKOUTS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setRawInput(sample.text);
                    setAnalysis(null);
                  }}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#F4F3EE] hover:bg-[#E2DFD6] text-[#334155] transition-colors"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <button
            id="btn-analyze-external-workout"
            type="button"
            disabled={!rawInput.trim() || isAnalyzing}
            onClick={handleAnalyze}
            className="w-full py-2.5 px-4 rounded-xl bg-[#14191F] hover:bg-[#262F39] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#FB923C]" />
            {isAnalyzing
              ? 'AI đang phân tích & gắn 4 tag...'
              : 'Phân tích AI & Gắn 4 Tag bắt buộc'}
          </button>

          {error && (
            <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </div>
          )}

          {/* 4 Mandatory AI Tags Preview */}
          {analysis && (
            <div className="rounded-2xl border border-[#E2DFD6] bg-[#F9F8F5] p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-700 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  Đã hoàn tất gắn 4 tag cấu trúc
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-[#E2DFD6] text-[#4B5563]">
                  {analysis.suggestedCategory} · ~{analysis.estimatedDurationMin} ph
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="text-[10px] font-mono uppercase text-[#64748B]">
                    1. Mục tiêu (Goal)
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#14191F]">
                    {analysis.tags.goal}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="text-[10px] font-mono uppercase text-[#64748B]">
                    2. Độ nặng (Intensity)
                  </div>
                  <div className="mt-1">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-mono font-bold ${
                        analysis.tags.intensity === 'High'
                          ? 'bg-red-100 text-red-800'
                          : analysis.tags.intensity === 'Moderate'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {analysis.tags.intensity}
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="text-[10px] font-mono uppercase text-[#64748B]">
                    3. Nhóm cơ (Muscle Groups)
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {analysis.tags.muscleGroups.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F4F3EE] text-[#14191F]"
                      >
                        {MUSCLE_LABELS_VI[m]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="text-[10px] font-mono uppercase text-[#64748B]">
                    4. Giai đoạn phù hợp (Phases)
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {analysis.tags.suitablePhases.map((p) => (
                      <span
                        key={p}
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                          p === plan.currentPhase
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-[#F4F3EE] text-[#4B5563]'
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {analysis.isHeavyLegStrength && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 flex items-start gap-2 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{analysis.tags.confidenceNote}</span>
                </div>
              )}

              <div className="pt-2 border-t border-[#E2DFD6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-[#14191F]">
                  <span>Chọn ngày xếp vào Tuần {selectedWeek}:</span>
                  <select
                    value={targetDay}
                    onChange={(e) => setTargetDay(e.target.value as DayOfWeek)}
                    className="rounded-lg border border-[#C9C5B9] bg-white px-2.5 py-1.5 text-xs font-bold"
                  >
                    <option value="Mon">Thứ 2 (Mon)</option>
                    <option value="Tue">Thứ 3 (Tue)</option>
                    <option value="Wed">Thứ 4 (Wed)</option>
                    <option value="Thu">Thứ 5 (Thu)</option>
                    <option value="Fri">Thứ 6 (Fri)</option>
                    <option value="Sat">Thứ 7 (Sat)</option>
                    <option value="Sun">Chủ nhật (Sun)</option>
                  </select>
                </label>

                <button
                  id="btn-confirm-import-workout"
                  type="button"
                  onClick={handleAddToCalendar}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors"
                >
                  <CalendarPlus className="w-4 h-4" />
                  Đưa vào lịch (Suggested)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
