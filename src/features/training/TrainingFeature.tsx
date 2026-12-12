'use client';

import React, { useState } from 'react';
import { Link2, Plus } from 'lucide-react';
import { Badge, Button, Modal, Tag } from '@/components/ui';
import {
  ANATOMY_IMAGE_URL,
  ANATOMY_MUSCLES_MOCK,
  EXTERNAL_WORKOUT_PRESET,
  INJURIES_MOCK,
  MockInjuryNote,
  MockMuscleDetail,
  MockTrainingWorkout,
  TRAINING_RULES,
  TRAINING_WEEK_META,
  ViewMode,
} from '@/data/mockData';
import { TrainingEmpty, TrainingError, TrainingSkeleton } from './TrainingStates';

interface TrainingFeatureProps {
  workouts: MockTrainingWorkout[];
  viewMode: ViewMode;
  effectiveTheme: 'light' | 'dark';
  initialOpenLogWorkoutId?: string | null;
  onConsumeOpenLogWorkout?: () => void;
  onApproveWorkout: (id: string) => void;
  onSwapWorkout: (id: string) => void;
  onDismissWorkout: (id: string) => void;
  onLogWorkoutResult: (
    id: string,
    distanceKm: number,
    elevationM: number,
    rpe: number,
    note: string
  ) => void;
  onAddExternalWorkout: (title: string, meta: string) => void;
  onRestoreDemo: () => void;
}

type MuscleSubTab = 'strength' | 'recovery' | 'injury';

function LowerLimbAnatomyPlate({
  selectedMuscle,
  onSelectMuscle,
  effectiveTheme,
}: {
  selectedMuscle: MockMuscleDetail['id'];
  onSelectMuscle: (id: MockMuscleDetail['id']) => void;
  effectiveTheme: 'light' | 'dark';
}) {
  const isDark = effectiveTheme === 'dark';
  return (
    <div
      className={`relative rounded-[10px] p-2 flex items-center justify-center ${
        isDark
          ? 'bg-[#EDF5F0] border border-[var(--rule)]'
          : 'bg-transparent'
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ANATOMY_IMAGE_URL}
        alt="Sơ đồ giải phẫu cơ đùi và cẳng chân cho chạy trail"
        className={`w-full h-52 object-contain mx-auto select-none ${
          isDark ? '' : 'mix-blend-multiply'
        }`}
      />

      {ANATOMY_MUSCLES_MOCK.map((m) => {
        const active = selectedMuscle === m.id;
        return (
          <button
            key={m.id}
            type="button"
            aria-label={`Chọn ${m.buttonLabel}`}
            aria-pressed={active}
            onClick={() => onSelectMuscle(m.id)}
            className={`absolute ${m.pinPositionClass} w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-xs font-mono font-bold shadow cursor-pointer transition-transform duration-100 ${
              m.pinTone === 'secondary'
                ? 'bg-[#A73918] text-white'
                : 'bg-[#012D1D] text-white'
            } ${active ? 'scale-125 ring-2 ring-[#012D1D]/40' : 'opacity-90 hover:opacity-100'}`}
          >
            {m.pinNumber}
          </button>
        );
      })}
    </div>
  );
}

export function TrainingFeature({
  workouts,
  viewMode,
  effectiveTheme,
  initialOpenLogWorkoutId = null,
  onConsumeOpenLogWorkout,
  onApproveWorkout,
  onSwapWorkout,
  onDismissWorkout,
  onLogWorkoutResult,
  onAddExternalWorkout,
  onRestoreDemo,
}: TrainingFeatureProps) {
  const [mobileSubTab, setMobileSubTab] = useState<'week' | 'anatomy'>('week');
  const [selectedMuscleId, setSelectedMuscleId] = useState<MockMuscleDetail['id']>('quads');
  const [muscleTab, setMuscleTab] = useState<MuscleSubTab>('strength');
  const [injuries, setInjuries] = useState<MockInjuryNote[]>(INJURIES_MOCK);

  // Modals
  const [addWebOpen, setAddWebOpen] = useState(false);
  const [webText, setWebText] = useState(EXTERNAL_WORKOUT_PRESET.defaultText);

  const [logModalWorkoutId, setLogModalWorkoutId] = useState<string | null>(
    initialOpenLogWorkoutId
  );
  const [logKm, setLogKm] = useState('14.5');
  const [logElev, setLogElev] = useState('820');
  const [logRpe, setLogRpe] = useState('7');
  const [logNote, setLogNote] = useState('Dốc cuối giữ nhịp tốt, gân Achilles ổn.');

  const [injuryModalOpen, setInjuryModalOpen] = useState(false);
  const [newInjuryArea, setNewInjuryArea] = useState('');
  const [newInjuryPain, setNewInjuryPain] = useState('3');
  const [newInjuryDuration, setNewInjuryDuration] = useState('2 ngày');

  const closeLogModal = () => {
    setLogModalWorkoutId(null);
    onConsumeOpenLogWorkout?.();
  };

  if (viewMode === 'loading') return <TrainingSkeleton />;
  if (viewMode === 'empty') {
    return (
      <TrainingEmpty
        onOpenAddModal={() => setAddWebOpen(true)}
        onRestoreDemo={onRestoreDemo}
      />
    );
  }
  if (viewMode === 'error') {
    return <TrainingError onRetry={onRestoreDemo} />;
  }

  const selectedMuscle =
    ANATOMY_MUSCLES_MOCK.find((m) => m.id === selectedMuscleId) ?? ANATOMY_MUSCLES_MOCK[0];

  const activeLogWorkout = workouts.find((w) => w.id === logModalWorkoutId);

  const handleOpenLog = (w: MockTrainingWorkout) => {
    setLogKm(String(w.distanceKm || 14.5));
    setLogElev(String(w.elevationM || 820));
    setLogRpe(String(w.rpe ?? 7));
    setLogNote(w.note ?? 'Dốc cuối giữ nhịp tốt, gân Achilles ổn.');
    setLogModalWorkoutId(w.id);
  };

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (logModalWorkoutId) {
      onLogWorkoutResult(
        logModalWorkoutId,
        parseFloat(logKm) || 14.5,
        parseInt(logElev, 10) || 820,
        Math.min(10, Math.max(1, parseInt(logRpe, 10) || 7)),
        logNote.trim()
      );
    }
    closeLogModal();
  };

  const handleSubmitExternal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = webText.trim();
    if (trimmed) {
      const shortTitle = trimmed.length > 48 ? `${trimmed.slice(0, 46)}…` : trimmed;
      onAddExternalWorkout(
        shortTitle,
        'Đổ dốc bền · Bắp chân, Quads · Trung bình · Build'
      );
    }
    setAddWebOpen(false);
  };

  const handleAddInjury = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInjuryArea.trim()) {
      setInjuryModalOpen(false);
      return;
    }
    setInjuries((prev) => [
      {
        id: `inj-${prev.length + 1}`,
        areaTitle: newInjuryArea.trim(),
        painLevel: Math.min(10, Math.max(1, parseInt(newInjuryPain, 10) || 3)),
        durationLabel: newInjuryDuration.trim() || 'Hôm nay',
        warning:
          'Dấu hiệu cần đi khám (Red flags): đau >5/10, sưng nóng buổi sáng hoặc đau khi đi bộ bình thường. Hệ thống gợi ý giảm tải — Blazzie không tự chẩn đoán y khoa.',
      },
      ...prev,
    ]);
    setNewInjuryArea('');
    setNewInjuryPain('3');
    setNewInjuryDuration('2 ngày');
    setInjuryModalOpen(false);
  };

  const renderStatusIndicator = (workout: MockTrainingWorkout) => {
    switch (workout.status) {
      case 'completed_coros':
        return (
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ok-ink)] whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ok-dot)]" aria-hidden="true" />
            <span>{workout.statusLabel}</span>
          </span>
        );
      case 'approved':
        return (
          <span className="font-mono text-xs font-semibold text-[var(--ink-2)] whitespace-nowrap">
            {workout.statusLabel}
          </span>
        );
      case 'ai_proposed':
        return <Badge variant="secondary">{workout.statusLabel}</Badge>;
      case 'suggested_reduce':
        return <Badge variant="warning">{workout.statusLabel}</Badge>;
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-5 md:pt-6 flex flex-col gap-5">
      {/* ================= HAIRLINE PAGE HEADER ================= */}
      <header className="pb-4 border-b border-[var(--rule)] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-2)]">
            Hôm nay tập gì? · Duyệt tay trước khi áp lịch
          </div>
          <h1 className="mt-1 text-[24px] sm:text-[30px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[var(--ink)]">
            Training · Tuần {TRAINING_WEEK_META.weekNumber} ({TRAINING_WEEK_META.phase})
          </h1>
          <p className="mt-1.5 font-mono text-[13px] text-[var(--ink-2)] tabular-nums">
            Mục tiêu: {TRAINING_WEEK_META.targetKm} km · +
            {TRAINING_WEEK_META.targetElevM.toLocaleString()} m D+ · Giảm tải kế tiếp: T
            {TRAINING_WEEK_META.nextDeloadWeek}
          </p>
        </div>

        <Button
          id="btn-open-web-workout"
          variant="primary"
          size="md"
          onClick={() => setAddWebOpen(true)}
          className="self-start sm:self-end shrink-0"
        >
          <Link2 className="w-4 h-4" aria-hidden="true" />
          <span>Dán bài từ mạng</span>
        </Button>
      </header>

      {/* ================= QUIET INLINE AI RULE LEDGER (ZERO PILL CLUTTER) ================= */}
      <div className="pb-3.5 border-b border-[var(--rule)] text-xs text-[var(--ink-2)] leading-relaxed">
        <span className="font-bold uppercase tracking-[0.06em] text-[var(--ink)] mr-2">
          5 luật AI:
        </span>
        <span>{TRAINING_RULES.join('  /  ')}</span>
      </div>

      {/* ================= MOBILE SUB-TAB SWITCHER ================= */}
      <div
        role="tablist"
        aria-label="Chế độ xem Training"
        className="grid lg:hidden grid-cols-2 bg-[var(--surface-tint)] p-1 rounded-[8px] border border-[var(--rule)] gap-1"
      >
        <button
          role="tab"
          type="button"
          aria-selected={mobileSubTab === 'week'}
          onClick={() => setMobileSubTab('week')}
          className={`min-h-[36px] px-3 py-1.5 rounded-[6px] text-xs font-bold cursor-pointer border transition-colors ${
            mobileSubTab === 'week'
              ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
              : 'border-transparent text-[var(--ink-2)]'
          }`}
        >
          Lịch tuần (T{TRAINING_WEEK_META.weekNumber})
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={mobileSubTab === 'anatomy'}
          onClick={() => setMobileSubTab('anatomy')}
          className={`min-h-[36px] px-3 py-1.5 rounded-[6px] text-xs font-bold cursor-pointer border transition-colors ${
            mobileSubTab === 'anatomy'
              ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
              : 'border-transparent text-[var(--ink-2)]'
          }`}
        >
          Anatomy &amp; Chấn thương
        </button>
      </div>

      {/* ================= 2-COLUMN HAIRLINE WORKSPACE ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 items-start">
        {/* LEFT: WEEKLY SCHEDULE WITH HUMAN-IN-THE-LOOP */}
        <section
          aria-label="Lịch tập tuần"
          className={`flex-col ${mobileSubTab === 'week' ? 'flex' : 'hidden lg:flex'}`}
        >
          <div className="flex items-baseline justify-between pb-2.5 border-b border-[var(--rule)]">
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
              Lịch tuần này
            </h2>
            <span className="font-mono text-xs text-[var(--ink-2)] tabular-nums">
              {workouts.length} buổi
            </span>
          </div>

          <div className="flex flex-col">
            {workouts.map((workout) => {
              const isProposed = workout.status === 'ai_proposed';
              const isToday = Boolean(workout.highlightToday);

              return (
                <article
                  key={workout.id}
                  className={`relative py-3 px-3 border-b border-[var(--rule)] flex flex-col gap-2 ${
                    isToday
                      ? 'overflow-hidden bg-[var(--surface)] rounded-[8px] pl-4 my-1.5 border border-[var(--rule)] before:content-[""] before:absolute before:left-0 before:inset-y-0 before:w-[3px] before:bg-[var(--accent)]'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <span
                        className={`text-xs font-bold block ${
                          isToday ? 'text-[var(--accent)]' : 'text-[var(--ink-2)]'
                        }`}
                      >
                        {workout.dayHeader}
                      </span>
                      <h3 className="mt-0.5 text-[15px] font-bold text-[var(--ink)] leading-snug">
                        {workout.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-[13px] text-[var(--ink-2)] ${
                          workout.isNoteBody ? 'font-sans' : 'font-mono tabular-nums'
                        }`}
                      >
                        {workout.meta}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      {renderStatusIndicator(workout)}
                      {!isProposed && !isToday && (
                        <button
                          id={`btn-log-${workout.id}`}
                          type="button"
                          onClick={() => handleOpenLog(workout)}
                          className="min-h-[28px] inline-flex items-center text-xs font-semibold text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer border border-transparent rounded px-1.5 py-1"
                        >
                          Log / sửa
                        </button>
                      )}
                    </div>
                  </div>

                  {(isProposed || isToday) && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {isProposed && (
                        <Button
                          id={`btn-approve-${workout.id}`}
                          variant="primary"
                          size="sm"
                          onClick={() => onApproveWorkout(workout.id)}
                        >
                          Duyệt bài
                        </Button>
                      )}
                      <Button
                        id={`btn-log-${workout.id}`}
                        variant={isProposed ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => handleOpenLog(workout)}
                      >
                        Log kết quả
                      </Button>
                      {isProposed && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onSwapWorkout(workout.id)}
                          >
                            Đổi
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => onDismissWorkout(workout.id)}
                            className="ml-auto"
                          >
                            Bỏ
                          </Button>
                        </>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* RIGHT: SHARED INTERACTIVE ANATOMY + NON-DIAGNOSTIC INJURIES */}
        <section
          aria-label="Sơ đồ giải phẫu và chấn thương"
          className={`flex-col gap-7 ${
            mobileSubTab === 'anatomy' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Interactive Anatomy Block */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--rule)]">
              <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                Anatomy chi dưới
              </h2>
              <span className="text-xs text-[var(--ink-2)]">Chạm số 1–3 để lọc bài</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <LowerLimbAnatomyPlate
                selectedMuscle={selectedMuscleId}
                onSelectMuscle={setSelectedMuscleId}
                effectiveTheme={effectiveTheme}
              />

              {/* Hairline-divided muscle selector list (replaces 3 stacked boxes) */}
              <div className="border-y border-[var(--rule)] divide-y divide-[var(--rule)] flex flex-col">
                {ANATOMY_MUSCLES_MOCK.map((muscle) => {
                  const active = muscle.id === selectedMuscleId;
                  return (
                    <button
                      key={muscle.id}
                      id={`muscle-btn-${muscle.id}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMuscleId(muscle.id)}
                      className={`min-h-[42px] text-left px-3 py-2.5 text-[13px] font-bold transition-colors cursor-pointer flex items-center gap-2 border-l-[3px] border-y-0 border-r-0 ${
                        active
                          ? 'bg-[var(--surface)] text-[var(--accent)] border-l-[var(--accent)]'
                          : 'bg-transparent text-[var(--ink)] border-l-transparent hover:bg-[var(--surface-tint)]/60'
                      }`}
                    >
                      <span className="font-mono">{muscle.pinNumber}.</span>
                      <span>{muscle.buttonLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Sub-tabs per Muscle: Strength / Recovery / Injuries */}
            <div className="pt-2 border-t border-[var(--rule)] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[16px] font-bold text-[var(--ink)]">
                  {selectedMuscle.title}
                </h3>
                <div
                  role="tablist"
                  aria-label="Phân mục nhóm cơ"
                  className="inline-flex gap-1 bg-[var(--surface-tint)] p-1 rounded-[8px] border border-[var(--rule)]"
                >
                  {(
                    [
                      { id: 'strength', label: 'Bổ trợ' },
                      { id: 'recovery', label: 'Phục hồi' },
                      { id: 'injury', label: 'Chấn thương' },
                    ] as const
                  ).map((t) => {
                    const active = muscleTab === t.id;
                    return (
                      <button
                        key={t.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setMuscleTab(t.id)}
                        className={`min-h-[28px] px-2.5 py-1 rounded-[6px] text-xs font-bold cursor-pointer border transition-colors ${
                          active
                            ? 'bg-[var(--surface)] text-[var(--ink)] border-[var(--rule)]'
                            : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {muscleTab === 'strength' && (
                <ul className="m-0 pl-4 flex flex-col gap-1.5 text-[14px] text-[var(--ink)] leading-relaxed">
                  {selectedMuscle.strengthList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {muscleTab === 'recovery' && (
                <ul className="m-0 pl-4 flex flex-col gap-1.5 text-[14px] text-[var(--ink)] leading-relaxed">
                  {selectedMuscle.recoveryList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {muscleTab === 'injury' && (
                <div className="px-3.5 py-3 border-l-[3px] border-l-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)] rounded-r-[8px] text-[14px] flex flex-col gap-2">
                  <p className="m-0">{selectedMuscle.injuryWatchNote}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setNewInjuryArea(selectedMuscle.title);
                      setInjuryModalOpen(true);
                    }}
                    className="self-start text-xs font-bold text-[var(--blaze)] hover:underline cursor-pointer border border-transparent rounded px-1 py-0.5"
                  >
                    + Ghi nhận cơn đau vùng này
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Non-Diagnostic Injury Log */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--rule)]">
              <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
                Theo dõi chấn thương
              </h2>
              <Badge variant="warning">{injuries.length} vùng theo dõi</Badge>
            </div>

            {injuries.map((inj) => (
              <div
                key={inj.id}
                role="alert"
                className="px-3.5 py-3 border-l-[3px] border-l-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)] rounded-r-[8px] flex flex-col gap-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>
                    {inj.areaTitle} · Đau {inj.painLevel}/10
                  </span>
                  <span className="font-mono">{inj.durationLabel}</span>
                </div>
                <p className="m-0 text-[13px] leading-relaxed opacity-95">{inj.warning}</p>
              </div>
            ))}

            <Button
              variant="outline"
              size="md"
              fullWidth
              onClick={() => setInjuryModalOpen(true)}
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Ghi nhận triệu chứng mới</span>
            </Button>
          </div>
        </section>
      </div>

      {/* ================= MODAL: ADD WEB WORKOUT (4 AI TAGS) ================= */}
      <Modal
        open={addWebOpen}
        onClose={() => setAddWebOpen(false)}
        title="Thêm bài tập từ mạng (AI gắn 4 tag)"
      >
        <form onSubmit={handleSubmitExternal} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[var(--ink-2)]">
              Dán link hoặc nội dung bài tập
            </span>
            <textarea
              rows={3}
              value={webText}
              onChange={(e) => setWebText(e.target.value)}
              className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] p-3"
              placeholder="Dán mô tả bài tập..."
            />
          </label>
          <div className="border-t border-[var(--rule)] pt-3 flex flex-col gap-2">
            <span className="text-xs font-bold text-[var(--ink)]">
              AI tự động gắn 4 tag trước khi cho phép xếp lịch:
            </span>
            <div className="flex flex-wrap gap-2">
              {EXTERNAL_WORKOUT_PRESET.tags.map((t) => (
                <Tag key={t.label} tone={t.tone}>
                  {t.label}
                </Tag>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setAddWebOpen(false)}>
              Huỷ
            </Button>
            <Button type="submit" variant="primary">
              Đưa vào lịch (Chờ duyệt)
            </Button>
          </div>
        </form>
      </Modal>

      {/* ================= MODAL: LOG WORKOUT RESULT ================= */}
      <Modal
        open={logModalWorkoutId !== null}
        onClose={closeLogModal}
        title={`Log kết quả: ${activeLogWorkout?.title ?? 'Buổi tập'}`}
        size="md"
      >
        <form onSubmit={handleSaveLog} className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Quãng đường (km)</span>
              <input
                type="text"
                value={logKm}
                onChange={(e) => setLogKm(e.target.value)}
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] font-mono text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Độ cao (m D+)</span>
              <input
                type="text"
                value={logElev}
                onChange={(e) => setLogElev(e.target.value)}
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] font-mono text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">RPE (1–10)</span>
              <input
                type="number"
                min={1}
                max={10}
                value={logRpe}
                onChange={(e) => setLogRpe(e.target.value)}
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] font-mono text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[var(--ink-2)]">Ghi chú cảm nhận</span>
            <textarea
              rows={2}
              value={logNote}
              onChange={(e) => setLogNote(e.target.value)}
              className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] p-3"
            />
          </label>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Lưu kết quả thực tế
          </Button>
        </form>
      </Modal>

      {/* ================= MODAL: RECORD INJURY SYMPTOM (NON-DIAGNOSTIC) ================= */}
      <Modal
        open={injuryModalOpen}
        onClose={() => setInjuryModalOpen(false)}
        title="Ghi nhận triệu chứng đau"
        size="md"
      >
        <form onSubmit={handleAddInjury} className="flex flex-col gap-4">
          <div className="px-3.5 py-3 border-l-[3px] border-l-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)] rounded-r-[8px] text-xs leading-relaxed">
            Chỉ ghi nhận vị trí, mức đau và thời gian để giảm tải giáo án. Nếu đau &gt;5/10, sưng nóng buổi sáng hoặc không chịu được lực, hãy dừng chạy dốc và đi khám bác sĩ thể thao. <strong>Blazzie tuyệt đối không chẩn đoán y khoa.</strong>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[var(--ink-2)]">Vùng cơ / khớp đang đau</span>
            <input
              type="text"
              required
              value={newInjuryArea}
              onChange={(e) => setNewInjuryArea(e.target.value)}
              placeholder="VD: Gối ngoài phải, Gân Achilles trái..."
              className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] px-3 py-2"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Mức độ đau (1–10)</span>
              <input
                type="number"
                min={1}
                max={10}
                value={newInjuryPain}
                onChange={(e) => setNewInjuryPain(e.target.value)}
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] font-mono text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Thời gian xuất hiện</span>
              <input
                type="text"
                value={newInjuryDuration}
                onChange={(e) => setNewInjuryDuration(e.target.value)}
                placeholder="VD: 3 ngày"
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
          </div>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Lưu triệu chứng &amp; gợi ý giảm tải
          </Button>
        </form>
      </Modal>
    </div>
  );
}
