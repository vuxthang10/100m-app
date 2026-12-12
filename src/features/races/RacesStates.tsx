import React from 'react';
import { AlertTriangle, Flag } from 'lucide-react';
import { Button, EmptyState, Skeleton } from '@/components/ui';

export function RacesSkeleton() {
  return (
    <div
      className="max-w-[1280px] mx-auto px-4 md:px-6 pt-6 flex flex-col gap-6"
      aria-busy="true"
      aria-label="Đang tải Races"
    >
      <div className="pb-4 border-b border-[var(--rule)] flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3.5 w-44" />
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-10 w-40" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] gap-8">
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-44 w-full" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface RacesEmptyProps {
  onOpenReviewModal: () => void;
  onRestoreDemo: () => void;
}

export function RacesEmpty({ onOpenReviewModal, onRestoreDemo }: RacesEmptyProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          Races · Phân tích giải 100 Mile
        </h1>
      </div>
      <EmptyState
        icon={<Flag className="w-6 h-6" />}
        title="Chưa có giải đấu 100 Mile nào trong danh sách"
        description="Thêm giải đấu mục tiêu và tải file GPX hoặc dán bài review thực tế để Blazzie đánh giá độ khó và xây dựng giáo án tương ứng."
        actionLabel="Dán review giải đầu tiên"
        onAction={onOpenReviewModal}
        secondaryLabel="Nạp danh sách giải mẫu"
        onSecondary={onRestoreDemo}
      />
    </div>
  );
}

export function RacesError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Races</h1>
      </div>
      <div
        role="alert"
        className="border-l-[3px] border-l-[var(--danger)] border-y border-r border-[var(--rule)] bg-[var(--surface)] rounded-r-[10px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[var(--danger)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-[var(--ink)]">
              Không thể nạp dữ liệu GPX và thời tiết giải đấu
            </h2>
            <p className="text-sm text-[var(--ink-2)]">
              Kiểm tra kết nối hoặc tải lại để khôi phục hồ sơ UTMB, VMM và Doi Inthanon.
            </p>
          </div>
        </div>
        <Button variant="primary" size="md" onClick={onRetry}>
          Thử tải lại
        </Button>
      </div>
    </div>
  );
}
