import React from 'react';
import { AlertTriangle, Calendar } from 'lucide-react';
import { Button, EmptyState, Skeleton } from '@/components/ui';

export function TrainingSkeleton() {
  return (
    <div
      className="max-w-[1280px] mx-auto px-4 md:px-6 pt-6 flex flex-col gap-6"
      aria-busy="true"
      aria-label="Đang tải Training"
    >
      <div className="pb-4 border-b border-[var(--rule)] flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3.5 w-44" />
          <Skeleton className="h-8 w-72" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-10 w-40" />
      </div>

      <div className="flex flex-wrap gap-2 pb-4 border-b border-[var(--rule)]">
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-7 w-36" />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8">
        <div className="flex flex-col gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-60 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    </div>
  );
}

interface TrainingEmptyProps {
  onOpenAddModal: () => void;
  onRestoreDemo: () => void;
}

export function TrainingEmpty({ onOpenAddModal, onRestoreDemo }: TrainingEmptyProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          Training · Lịch tập tuần
        </h1>
      </div>
      <EmptyState
        icon={<Calendar className="w-6 h-6" />}
        title="Tuần này chưa có giáo án được xếp"
        description="Bạn có thể dán bài tập tìm thấy trên mạng để AI tự động gắn 4 tag (Mục tiêu, Nhóm cơ, Độ nặng, Giai đoạn) hoặc khôi phục giáo án tuần 14 mẫu."
        actionLabel="Dán bài từ mạng"
        onAction={onOpenAddModal}
        secondaryLabel="Khôi phục giáo án Tuần 14"
        onSecondary={onRestoreDemo}
      />
    </div>
  );
}

export function TrainingError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Training</h1>
      </div>
      <div
        role="alert"
        className="border-l-[3px] border-l-[var(--danger)] border-y border-r border-[var(--rule)] bg-[var(--surface)] rounded-r-[10px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[var(--danger)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-[var(--ink)]">
              Không thể tải danh sách bài tập từ bộ nhớ giáo án
            </h2>
            <p className="text-sm text-[var(--ink-2)]">
              Vui lòng thử tải lại để khôi phục lịch tuần 14 và trạng thái duyệt tay của bạn.
            </p>
          </div>
        </div>
        <Button variant="primary" size="md" onClick={onRetry}>
          Tải lại giáo án
        </Button>
      </div>
    </div>
  );
}
