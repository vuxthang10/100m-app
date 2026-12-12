'use client';

import React, { useState } from 'react';
import { Link2 } from 'lucide-react';
import { Badge, Button, Card, Modal, Tag } from '@/components/ui';
import {
  ANATOMY_MUSCLES_MOCK,
  EXTERNAL_WORKOUT_PRESET,
  INJURIES_MOCK,
  MockInjuryNote,
  MockMuscleDetail,
  MockTrainingWorkout,
  TRAINING_RULES_DESKTOP,
  TRAINING_RULES_MOBILE,
  TRAINING_WEEK_META,
  TRAINING_WORKOUTS_MOCK,
  ViewMode,
} from '@/data/mockData';
import { TrainingEmpty, TrainingSkeleton } from './TrainingStates';

interface TrainingFeatureProps {
  viewMode: ViewMode;
  initialOpenLogModal?: boolean;
  onConsumeOpenLogModal?: () => void;
  onRestoreDemo: () => void;
}

function LowerLimbAnatomyDiagram({
  selectedMuscle,
  onSelectMuscle,
}: {
  selectedMuscle: MockMuscleDetail['id'];
  onSelectMuscle: (id: MockMuscleDetail['id']) => void;
}) {
  const isSelected = (id: MockMuscleDetail['id']) => selectedMuscle === id;

  return (
    <div className="relative bg-surface-container-lowest border border-outline-variant rounded p-gutter-xs flex items-center justify-center">
      <svg
        viewBox="0 0 180 260"
        className="w-full h-52 lg:h-56 mx-auto select-none"
        role="img"
        aria-label="Giải phẫu cơ đùi và cẳng chân"
      >
        {/* Pelvis / Hip contour */}
        <path
          d="M 42 18 Q 90 8 138 18 L 130 56 Q 90 66 50 56 Z"
          fill="#EEF6EE"
          stroke="#C1C8C2"
          strokeWidth="1.5"
        />
        {/* Left Leg Base */}
        <path
          d="M 52 56 L 84 56 L 80 144 L 74 224 L 54 224 L 50 144 Z"
          fill="#EEF6EE"
          stroke="#C1C8C2"
          strokeWidth="1.5"
        />
        {/* Right Leg Base */}
        <path
          d="M 96 56 L 128 56 L 130 144 L 126 224 L 106 224 L 100 144 Z"
          fill="#EEF6EE"
          stroke="#C1C8C2"
          strokeWidth="1.5"
        />
        {/* Feet */}
        <ellipse cx="62" cy="236" rx="14" ry="8" fill="#E2EAE2" stroke="#C1C8C2" strokeWidth="1.2" />
        <ellipse cx="118" cy="236" rx="14" ry="8" fill="#E2EAE2" stroke="#C1C8C2" strokeWidth="1.2" />

        {/* 1. Quads (Left & Right front thigh) */}
        <rect
          x="54"
          y="64"
          width="26"
          height="62"
          rx="11"
          fill={isSelected('quads') ? '#012D1D' : '#1B4332'}
          fillOpacity={isSelected('quads') ? '0.92' : '0.45'}
          className="cursor-pointer transition-opacity"
          onClick={() => onSelectMuscle('quads')}
        />
        <rect
          x="100"
          y="64"
          width="24"
          height="62"
          rx="11"
          fill={isSelected('quads') ? '#012D1D' : '#1B4332'}
          fillOpacity={isSelected('quads') ? '0.82' : '0.32'}
          className="cursor-pointer transition-opacity"
          onClick={() => onSelectMuscle('quads')}
        />

        {/* 2. ITB (Outer lateral thigh band) */}
        <path
          d="M 124 62 Q 134 102 128 144"
          fill="none"
          stroke={isSelected('itb') ? '#012D1D' : '#1B4332'}
          strokeWidth={isSelected('itb') ? '7' : '4.5'}
          strokeLinecap="round"
          className="cursor-pointer transition-all"
          onClick={() => onSelectMuscle('itb')}
        />

        {/* Knee outlines */}
        <circle cx="67" cy="142" r="10" fill="#DDE5DD" stroke="#717973" strokeWidth="1.2" />
        <circle cx="113" cy="142" r="10" fill="#DDE5DD" stroke="#717973" strokeWidth="1.2" />

        {/* Calves */}
        <ellipse
          cx="65"
          cy="178"
          rx="10"
          ry="24"
          fill={isSelected('achilles') ? '#A73918' : '#717973'}
          fillOpacity={isSelected('achilles') ? '0.45' : '0.25'}
          className="cursor-pointer"
          onClick={() => onSelectMuscle('achilles')}
        />
        <ellipse
          cx="115"
          cy="178"
          rx="10"
          ry="24"
          fill={isSelected('achilles') ? '#A73918' : '#717973'}
          fillOpacity={isSelected('achilles') ? '0.45' : '0.25'}
          className="cursor-pointer"
          onClick={() => onSelectMuscle('achilles')}
        />

        {/* 3. Achilles Tendon Hotspot */}
        <rect
          x="110"
          y="202"
          width="11"
          height="24"
          rx="5"
          fill="#A73918"
          fillOpacity={isSelected('achilles') ? '1' : '0.75'}
          className="cursor-pointer"
          onClick={() => onSelectMuscle('achilles')}
        />
      </svg>

      {/* Numbered Interactive Pins (matching training_desktop & training_mobile) */}
      {ANATOMY_MUSCLES_MOCK.map((m) => (
        <button
          key={m.id}
          type="button"
          aria-label={`Chọn ${m.buttonLabelDesktop}`}
          onClick={() => onSelectMuscle(m.id)}
          className={`absolute ${m.pinPositionClass} w-5 h-5 rounded-full border-2 border-surface-container-lowest flex items-center justify-center text-label-sm font-mono cursor-pointer transition-transform duration-100 ${
            m.pinTone === 'secondary'
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary text-on-primary'
          } ${isSelected(m.id) ? 'scale-115 ring-2 ring-primary/30' : ''}`}
        >
          {m.pinNumber}
        </button>
      ))}
    </div>
  );
}

export function TrainingFeature({
  viewMode,
  initialOpenLogModal = false,
  onConsumeOpenLogModal,
  onRestoreDemo,
}: TrainingFeatureProps) {
  const [mobileSubTab, setMobileSubTab] = useState<'week' | 'anatomy'>('week');
  const [workouts, setWorkouts] = useState<MockTrainingWorkout[]>(TRAINING_WORKOUTS_MOCK);
  const [selectedMuscleId, setSelectedMuscleId] = useState<MockMuscleDetail['id']>('quads');
  const [injuries, setInjuries] = useState<MockInjuryNote[]>(INJURIES_MOCK);

  // Modals
  const [addWebOpen, setAddWebOpen] = useState(false);
  const [webText, setWebText] = useState(EXTERNAL_WORKOUT_PRESET.defaultText);

  const [logModalWorkoutId, setLogModalWorkoutId] = useState<string | null>(
    initialOpenLogModal ? 'thu' : null
  );
  const [logKm, setLogKm] = useState('14.5');
  const [logElev, setLogElev] = useState('820');

  const [injuryModalOpen, setInjuryModalOpen] = useState(false);
  const [newInjuryArea, setNewInjuryArea] = useState('');
  const [newInjuryPain, setNewInjuryPain] = useState('3');

  const closeLogModal = () => {
    setLogModalWorkoutId(null);
    onConsumeOpenLogModal?.();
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

  const selectedMuscle =
    ANATOMY_MUSCLES_MOCK.find((m) => m.id === selectedMuscleId) ?? ANATOMY_MUSCLES_MOCK[0];

  const handleApproveWorkout = (id: string) => {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: 'approved', statusLabel: 'Đã duyệt' } : w
      )
    );
  };

  const handleDismissWorkout = (id: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const handleSwapWorkout = (id: string) => {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              titleDesktop: 'Trail Zone 2 Đồi Nhấp Nhô (Đã đổi)',
              titleMobile: 'Trail Zone 2 Đồi Nhấp Nhô (Đã đổi)',
              metaDesktop: '12.0 km · +480m D+ · Giảm tải gân Achilles',
              metaMobile: '12.0 km · +480m D+ · Giảm tải Achilles',
              status: 'approved',
              statusLabel: 'Đã đổi & duyệt',
            }
          : w
      )
    );
  };

  const handleAddExternalWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = webText.trim();
    if (trimmed) {
      setWorkouts((prev) => [
        ...prev,
        {
          id: `web-${prev.length + 1}`,
          dayHeaderDesktop: 'Thứ Bảy · Bổ trợ (Từ web)',
          dayHeaderMobile: 'Thứ Bảy · Bổ trợ (Từ web)',
          titleDesktop: trimmed.length > 46 ? `${trimmed.slice(0, 44)}...` : trimmed,
          titleMobile: trimmed.length > 42 ? `${trimmed.slice(0, 40)}...` : trimmed,
          metaDesktop: 'Mục tiêu: Đổ dốc bền · Bắp chân, Quads · Trung bình · Build',
          metaMobile: 'Đổ dốc bền · Bắp chân, Quads · Build',
          distanceKm: 0,
          elevationM: 0,
          status: 'ai_proposed',
          statusLabel: 'AI đề xuất',
        },
      ]);
    }
    setAddWebOpen(false);
  };

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (logModalWorkoutId) {
      const kmVal = parseFloat(logKm) || 14.5;
      const elevVal = parseInt(logElev, 10) || 820;
      setWorkouts((prev) =>
        prev.map((w) =>
          w.id === logModalWorkoutId
            ? {
                ...w,
                distanceKm: kmVal,
                elevationM: elevVal,
                metaDesktop: `${kmVal} km · +${elevVal}m D+ · Đã log kết quả thực tế`,
                metaMobile: `${kmVal} km · +${elevVal}m D+ · Đã log`,
                status: 'completed_coros',
                statusLabel: 'Đã xong · Đã log',
              }
            : w
        )
      );
    }
    closeLogModal();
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
        painDesktop: `${newInjuryArea.trim()} · Đau ${newInjuryPain}/10`,
        painMobile: `${newInjuryArea.trim()} · Đau ${newInjuryPain}/10`,
        warningDesktop:
          'Dấu hiệu cần đi khám: Đau >5/10, sưng nóng buổi sáng. Hệ thống gợi ý giảm tải, không tự chẩn đoán y khoa.',
        warningMobile:
          'Cảnh báo: Nếu đau tăng >5/10 hoặc sưng nóng, dừng chạy dốc và đi khám bác sĩ thể thao. App không tự chẩn đoán y khoa.',
      },
      ...prev,
    ]);
    setNewInjuryArea('');
    setNewInjuryPain('3');
    setInjuryModalOpen(false);
  };

  const renderStatusBadge = (workout: MockTrainingWorkout) => {
    switch (workout.status) {
      case 'completed_coros':
        return <Badge variant="success">{workout.statusLabel}</Badge>;
      case 'ai_proposed':
        return <Badge variant="secondary">{workout.statusLabel}</Badge>;
      case 'approved':
        return <Badge variant="primary-container">{workout.statusLabel}</Badge>;
      case 'suggested_reduce':
        return <Badge variant="warning">{workout.statusLabel}</Badge>;
    }
  };

  return (
    <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* ================= DESKTOP HEADER (training_desktop/code.html) ================= */}
      <header className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-display-lg text-on-surface">
            Training · Tuần {TRAINING_WEEK_META.weekNumber} ({TRAINING_WEEK_META.phase})
          </h1>
          <p className="font-mono text-mono-md text-on-surface-variant tabular-nums">
            Mục tiêu tuần: {TRAINING_WEEK_META.targetKm} km · +
            {TRAINING_WEEK_META.targetElevM.toLocaleString()} m D+ · Tuần giảm tải kế tiếp:
            Tuần {TRAINING_WEEK_META.nextDeloadWeek}
          </p>
        </div>
        <Button
          id="btn-open-web-workout-desktop"
          variant="primary"
          size="lg"
          onClick={() => setAddWebOpen(true)}
        >
          <Link2 className="w-4 h-4" aria-hidden="true" />
          <span>Dán bài từ mạng (AI gắn tag)</span>
        </Button>
      </header>

      {/* ================= DESKTOP SCHEDULING RULES STRIP ================= */}
      <div className="hidden lg:flex bg-surface-container-low border border-outline-variant rounded-md p-gutter-sm flex-wrap items-center gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          Luật xếp lịch đang bật:
        </span>
        {TRAINING_RULES_DESKTOP.map((rule) => (
          <Tag key={rule} tone="surface">
            {rule}
          </Tag>
        ))}
      </div>

      {/* ================= MOBILE SUB-TAB SWITCHER (training_mobile/code.html) ================= */}
      <div
        role="tablist"
        aria-label="Chế độ Training"
        className="grid lg:hidden grid-cols-2 bg-surface-container p-gutter-xs rounded border border-outline-variant gap-gutter-xs"
      >
        <button
          role="tab"
          type="button"
          aria-selected={mobileSubTab === 'week'}
          onClick={() => setMobileSubTab('week')}
          className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-100 ${
            mobileSubTab === 'week'
              ? 'bg-surface-container-lowest text-on-surface'
              : 'text-on-surface-variant'
          }`}
        >
          Lịch tuần (T{TRAINING_WEEK_META.weekNumber})
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={mobileSubTab === 'anatomy'}
          onClick={() => setMobileSubTab('anatomy')}
          className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-100 ${
            mobileSubTab === 'anatomy'
              ? 'bg-surface-container-lowest text-on-surface'
              : 'text-on-surface-variant'
          }`}
        >
          Anatomy &amp; Chấn thương
        </button>
      </div>

      {/* ================= 12-COL SPLIT (DESKTOP: 7/5) / TABBED PANELS (MOBILE) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-start">
        {/* LEFT (7 cols desktop): Weekly Schedule */}
        <section
          aria-label="Lịch tập tuần"
          className={`lg:col-span-7 flex-col gap-gutter-md lg:gap-gutter-sm ${
            mobileSubTab === 'week' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Mobile Action Bar + Compact Rules Banner */}
          <div className="flex lg:hidden items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <h1 className="font-headline text-headline-md text-on-surface">
                Tuần {TRAINING_WEEK_META.weekNumber} · {TRAINING_WEEK_META.phase}
              </h1>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {TRAINING_WEEK_META.targetKm} km · +
                {TRAINING_WEEK_META.targetElevM.toLocaleString()} m D+ · Giảm tải T
                {TRAINING_WEEK_META.nextDeloadWeek}
              </span>
            </div>
            <Button
              id="btn-open-web-workout-mobile"
              variant="primary"
              size="sm"
              onClick={() => setAddWebOpen(true)}
              className="shrink-0"
            >
              <Link2 className="w-4 h-4" aria-hidden="true" />
              <span>Dán bài web</span>
            </Button>
          </div>

          <div className="flex lg:hidden bg-surface-container-low border border-outline-variant rounded-md p-gutter-sm flex-wrap gap-gutter-xs">
            {TRAINING_RULES_MOBILE.map((rule) => (
              <Tag key={rule} tone="surface">
                {rule}
              </Tag>
            ))}
          </div>

          <h2 className="hidden lg:block font-headline text-headline-md text-on-surface">
            Lịch tuần này
          </h2>

          {/* Workout Cards */}
          <div className="flex flex-col gap-gutter-sm">
            {workouts.map((workout) => {
              const isProposed = workout.status === 'ai_proposed';
              const isCompletedRow =
                workout.status === 'completed_coros' && !workout.highlightToday;

              if (isCompletedRow) {
                return (
                  <Card
                    key={workout.id}
                    variant="elevated"
                    padding="md"
                    className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xs lg:gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between lg:block">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {workout.dayHeaderDesktop}
                        </span>
                        <div className="lg:hidden">{renderStatusBadge(workout)}</div>
                      </div>
                      <h3 className="font-headline text-title-md text-on-surface">
                        {workout.titleDesktop}
                      </h3>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {workout.metaDesktop}
                      </span>
                    </div>
                    <div className="hidden lg:block shrink-0">
                      {renderStatusBadge(workout)}
                    </div>
                  </Card>
                );
              }

              return (
                <Card
                  key={workout.id}
                  variant="elevated"
                  padding="md"
                  className={`flex flex-col gap-gutter-sm ${
                    workout.highlightToday
                      ? 'border border-primary lg:border-2 lg:border-primary'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm ${
                        workout.highlightToday
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {workout.dayHeaderDesktop}
                    </span>
                    {renderStatusBadge(workout)}
                  </div>

                  <div>
                    <h3
                      className={`font-headline text-on-surface ${
                        workout.highlightToday ? 'text-title-lg' : 'text-title-md'
                      }`}
                    >
                      <span className="hidden lg:inline">{workout.titleDesktop}</span>
                      <span className="lg:hidden">{workout.titleMobile}</span>
                    </h3>
                    <p
                      className={`mt-gutter-xs ${
                        workout.isNoteBody
                          ? 'font-body text-body-md text-on-surface-variant'
                          : 'font-mono text-mono-sm text-on-surface-variant tabular-nums'
                      }`}
                    >
                      <span className="hidden lg:inline">{workout.metaDesktop}</span>
                      <span className="lg:hidden">{workout.metaMobile}</span>
                    </p>
                  </div>

                  {isProposed && (
                    <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                      <Button
                        id={`btn-approve-${workout.id}`}
                        variant="primary"
                        size="sm"
                        onClick={() => handleApproveWorkout(workout.id)}
                        className="px-gutter-md"
                      >
                        <span className="hidden lg:inline">Duyệt bài</span>
                        <span className="lg:hidden">Duyệt</span>
                      </Button>
                      <Button
                        id={`btn-log-${workout.id}`}
                        variant="tonal"
                        size="sm"
                        onClick={() => {
                          setLogKm(String(workout.distanceKm || 14.5));
                          setLogElev(String(workout.elevationM || 820));
                          setLogModalWorkoutId(workout.id);
                        }}
                        className="px-gutter-md"
                      >
                        <span className="hidden lg:inline">Xem &amp; Log kết quả</span>
                        <span className="lg:hidden">Log</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSwapWorkout(workout.id)}
                      >
                        Đổi
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDismissWorkout(workout.id)}
                        className="ml-auto"
                      >
                        Bỏ
                      </Button>
                    </footer>
                  )}
                </Card>
              );
            })}
          </div>
        </section>

        {/* RIGHT (5 cols desktop): Shared Anatomy & Injuries */}
        <section
          aria-label="Anatomy và chấn thương"
          className={`lg:col-span-5 flex-col gap-gutter-md ${
            mobileSubTab === 'anatomy' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Anatomy Card */}
          <Card variant="elevated" padding="md" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-on-surface">
                <span className="hidden lg:inline">Anatomy dùng chung</span>
                <span className="lg:hidden">Anatomy tương tác</span>
              </h2>
              <span className="font-label text-label-sm text-on-surface-variant">
                <span className="hidden lg:inline">Chạm nhóm cơ</span>
                <span className="lg:hidden">Chạm nhóm cơ để xem bài</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm lg:gap-gutter-sm items-center">
              <LowerLimbAnatomyDiagram
                selectedMuscle={selectedMuscleId}
                onSelectMuscle={setSelectedMuscleId}
              />

              <div className="flex flex-col gap-gutter-xs">
                {ANATOMY_MUSCLES_MOCK.map((muscle) => {
                  const active = muscle.id === selectedMuscleId;
                  return (
                    <button
                      key={muscle.id}
                      id={`muscle-btn-${muscle.id}`}
                      type="button"
                      onClick={() => setSelectedMuscleId(muscle.id)}
                      className={`text-left px-gutter-sm py-gutter-xs rounded border font-label text-label-md lg:text-label-sm transition-colors duration-100 cursor-pointer ${
                        active
                          ? 'border-primary bg-primary-container text-on-primary-container'
                          : 'border-outline-variant bg-surface-container-low text-on-surface hover:border-primary'
                      }`}
                    >
                      <span className="hidden lg:inline">{muscle.buttonLabelDesktop}</span>
                      <span className="lg:hidden">{muscle.buttonLabelMobile}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-md text-on-surface">
                <span className="hidden lg:inline">{selectedMuscle.titleDesktop}</span>
                <span className="lg:hidden">{selectedMuscle.titleMobile}</span>
              </h3>
              <span className="lg:hidden font-label text-label-sm text-primary uppercase">
                Bài bổ trợ &amp; Giãn cơ
              </span>
              <p className="font-body text-body-md text-on-surface-variant lg:text-on-surface-variant">
                <span className="hidden lg:inline">{selectedMuscle.bodyDesktop}</span>
                <span className="lg:hidden text-on-surface">{selectedMuscle.bodyMobile}</span>
              </p>
            </div>
          </Card>

          {/* Injuries Card (Strictly Non-Diagnostic) */}
          <Card variant="elevated" padding="md" className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-title-lg text-on-surface">
                <span className="hidden lg:inline">Theo dõi chấn thương</span>
                <span className="lg:hidden">Ghi nhận chấn thương</span>
              </h2>
              <Badge variant="warning">
                <span className="hidden lg:inline">{injuries.length} cảnh báo</span>
                <span className="lg:hidden">Theo dõi {injuries.length} điểm</span>
              </Badge>
            </div>

            {injuries.map((inj) => (
              <div
                key={inj.id}
                className="bg-warning-container/60 border border-warning/30 rounded p-gutter-sm flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-md text-on-warning-container">
                  <span className="hidden lg:inline">{inj.painDesktop}</span>
                  <span className="lg:hidden">{inj.painMobile}</span>
                </span>
                <p className="font-body text-label-sm text-on-warning-container">
                  <span className="hidden lg:inline">{inj.warningDesktop}</span>
                  <span className="lg:hidden">{inj.warningMobile}</span>
                </p>
              </div>
            ))}

            <Button
              variant="tonal"
              size="sm"
              fullWidth
              onClick={() => setInjuryModalOpen(true)}
              className="py-gutter-xs lg:py-gutter-xs"
            >
              <span className="hidden lg:inline">+ Ghi nhận chấn thương mới</span>
              <span className="lg:hidden">+ Ghi nhận cơn đau mới</span>
            </Button>
          </Card>
        </section>
      </div>

      {/* ================= MODAL: ADD WEB WORKOUT (4 AI TAGS) ================= */}
      <Modal
        open={addWebOpen}
        onClose={() => setAddWebOpen(false)}
        title="Thêm bài tập từ mạng"
      >
        <form onSubmit={handleAddExternalWorkout} className="flex flex-col gap-gutter-md">
          <textarea
            rows={3}
            value={webText}
            onChange={(e) => setWebText(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-low text-body-md text-on-surface p-gutter-sm focus:outline-none focus:border-primary"
            placeholder="Dán mô tả bài tập..."
          />
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary">
              AI tự động phân loại trước khi xếp lịch:
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {EXTERNAL_WORKOUT_PRESET.tags.map((t) => (
                <Tag key={t.label} tone={t.tone}>
                  {t.label}
                </Tag>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-gutter-sm">
            <Button variant="outline" onClick={() => setAddWebOpen(false)}>
              Huỷ
            </Button>
            <Button type="submit" variant="primary">
              Xếp vào lịch tuần
            </Button>
          </div>
        </form>
      </Modal>

      {/* ================= MODAL: LOG WORKOUT ================= */}
      <Modal
        open={logModalWorkoutId !== null}
        onClose={closeLogModal}
        title="Log kết quả: Chạy dốc lặp 8x400m"
        size="md"
      >
        <form onSubmit={handleSaveLog} className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Quãng đường (km)
              </span>
              <input
                type="text"
                value={logKm}
                onChange={(e) => setLogKm(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md text-on-surface px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Độ cao D+ (m)
              </span>
              <input
                type="text"
                value={logElev}
                onChange={(e) => setLogElev(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md text-on-surface px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
              />
            </label>
          </div>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Lưu kết quả
          </Button>
        </form>
      </Modal>

      {/* ================= MODAL: RECORD INJURY SYMPTOM ================= */}
      <Modal
        open={injuryModalOpen}
        onClose={() => setInjuryModalOpen(false)}
        title="Ghi nhận triệu chứng đau"
        size="md"
      >
        <form onSubmit={handleAddInjury} className="flex flex-col gap-gutter-md">
          <div className="bg-warning-container/60 border border-warning/30 rounded p-gutter-sm font-body text-label-sm text-on-warning-container">
            Chỉ ghi nhận vị trí và mức đau để điều chỉnh tải tập. Nếu đau &gt;5/10, sưng nóng
            hoặc không chịu được lực, hãy đi khám bác sĩ thể thao. Blazzie không tự chẩn đoán
            y khoa.
          </div>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              Vùng cơ / khớp đang đau
            </span>
            <input
              type="text"
              required
              value={newInjuryArea}
              onChange={(e) => setNewInjuryArea(e.target.value)}
              placeholder="VD: Gối ngoài phải, Gân Achilles trái..."
              className="rounded border border-outline-variant bg-surface-container-low text-body-md text-on-surface px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              Mức độ đau (1–10)
            </span>
            <input
              type="number"
              min={1}
              max={10}
              value={newInjuryPain}
              onChange={(e) => setNewInjuryPain(e.target.value)}
              className="rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md text-on-surface px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
            />
          </label>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Lưu ghi chú triệu chứng
          </Button>
        </form>
      </Modal>
    </div>
  );
}
