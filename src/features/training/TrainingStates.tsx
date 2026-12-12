import React from 'react';
import { Calendar } from 'lucide-react';
import { Card, EmptyState, Skeleton } from '@/components/ui';

export function TrainingSkeleton() {
  return (
    <div className="flex flex-col gap-gutter-lg" aria-busy="true" aria-label="Đang tải Training">
      <div className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <Skeleton className="h-10 w-80" />
          <Skeleton className="h-5 w-96" />
        </div>
        <Skeleton className="h-10 w-56" />
      </div>

      {/* Rules strip skeleton */}
      <Card variant="tonal" padding="sm" className="flex flex-wrap gap-gutter-sm">
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-6 w-36 rounded-full" />
        ))}
      </Card>

      {/* 12-Col Split Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
          <Skeleton className="h-7 w-40" />
          {[0, 1, 2, 3].map((i) => (
            <Card key={i} variant="elevated" padding="md" className="flex flex-col gap-gutter-xs">
              <div className="flex justify-between">
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-6 w-64" />
              <Skeleton className="h-4 w-72" />
            </Card>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <Card variant="elevated" padding="md" className="flex flex-col gap-gutter-md">
            <Skeleton className="h-6 w-44" />
            <div className="grid grid-cols-2 gap-gutter-sm">
              <Skeleton className="h-52 w-full rounded" />
              <div className="flex flex-col gap-gutter-xs">
                <Skeleton className="h-9 w-full rounded" />
                <Skeleton className="h-9 w-full rounded" />
                <Skeleton className="h-9 w-full rounded" />
              </div>
            </div>
            <Skeleton className="h-12 w-full rounded" />
          </Card>
          <Card variant="elevated" padding="md" className="flex flex-col gap-gutter-sm">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-20 w-full rounded" />
          </Card>
        </div>
      </div>
    </div>
  );
}

interface TrainingEmptyProps {
  onOpenAddModal: () => void;
  onRestoreDemo: () => void;
}

export function TrainingEmpty({
  onOpenAddModal,
  onRestoreDemo,
}: TrainingEmptyProps) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="hidden lg:block">
        <h1 className="font-headline text-display-lg text-on-surface">
          Training · Lịch tập tuần
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Chưa có bài tập nào được xếp cho tuần hiện tại.
        </p>
      </div>
      <EmptyState
        icon={<Calendar className="w-7 h-7" />}
        title="Tuần này chưa có giáo án được xếp"
        description="Bạn có thể dán bài tập tìm thấy trên mạng để AI tự động gắn 4 tag (Mục tiêu, Nhóm cơ, Độ nặng, Giai đoạn) hoặc khôi phục giáo án tuần 14 mẫu."
        actionLabel="Dán bài từ mạng (AI gắn tag)"
        onAction={onOpenAddModal}
        secondaryLabel="Khôi phục giáo án Tuần 14"
        onSecondary={onRestoreDemo}
      />
    </div>
  );
}
