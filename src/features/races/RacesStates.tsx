import React from 'react';
import { Flag } from 'lucide-react';
import { Card, EmptyState, Skeleton } from '@/components/ui';

export function RacesSkeleton() {
  return (
    <div className="flex flex-col gap-gutter-lg" aria-busy="true" aria-label="Đang tải Races">
      <div className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-5 w-96" />
        </div>
        <Skeleton className="h-10 w-44" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <Skeleton className="h-6 w-40" />
          {[0, 1, 2].map((i) => (
            <Card key={i} variant="elevated" padding="md" className="flex flex-col gap-gutter-xs">
              <div className="flex justify-between">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-5 w-12 rounded-full" />
              </div>
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-36" />
            </Card>
          ))}
        </div>

        <Card variant="elevated" padding="none" className="lg:col-span-8 overflow-hidden">
          <Skeleton className="h-44 w-full rounded-none" />
          <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex justify-between items-start gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <Skeleton className="h-7 w-64" />
                <Skeleton className="h-4 w-80" />
              </div>
              <Skeleton className="h-9 w-36" />
            </div>
            <Skeleton className="h-28 w-full rounded" />
            <div className="grid grid-cols-2 gap-gutter-md">
              <Skeleton className="h-20 w-full rounded" />
              <Skeleton className="h-20 w-full rounded" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded" />
              ))}
            </div>
          </div>
        </Card>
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
    <div className="flex flex-col gap-gutter-lg">
      <div className="hidden lg:block">
        <h1 className="font-headline text-display-lg text-on-surface">Races</h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Phân tích GPX, thời tiết, review thực tế để đặt race làm căn cứ xếp giáo án.
        </p>
      </div>
      <EmptyState
        icon={<Flag className="w-7 h-7" />}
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
