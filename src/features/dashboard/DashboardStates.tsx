import React from 'react';
import { Activity } from 'lucide-react';
import { Card, EmptyState, Skeleton } from '@/components/ui';

export function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg" aria-busy="true" aria-label="Đang tải Dashboard">
      {/* Desktop Page Header Skeleton */}
      <div className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <Skeleton className="h-10 w-52" />
          <Skeleton className="h-5 w-96" />
        </div>
        <Skeleton className="h-10 w-44" />
      </div>

      {/* Target Race Hero Skeleton */}
      <Card variant="tonal" padding="lg" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-72" />
          </div>
          <div className="flex items-center gap-gutter-md">
            <Skeleton className="h-20 w-28 rounded-md" />
            <Skeleton className="hidden sm:block h-20 w-28 rounded-md" />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="flex flex-col gap-gutter-xs">
              <Skeleton className="h-2 w-full rounded-full" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
      </Card>

      {/* Cumulative Charts Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {[0, 1].map((idx) => (
          <Card key={idx} variant="elevated" padding="md" className="flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-gutter-xs">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-56" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <Skeleton className="h-3.5 w-16" />
                <Skeleton className="h-7 w-28" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-7 w-28" />
              </div>
            </div>
            <Skeleton className="h-32 w-full rounded" />
          </Card>
        ))}
      </div>

      {/* Bottom Split Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
        <Card variant="elevated" padding="md" className="md:col-span-7 flex flex-col gap-gutter-sm">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-80" />
          <Skeleton className="h-9 w-44 mt-2" />
        </Card>
        <Card variant="tonal" padding="md" className="md:col-span-5 flex flex-col gap-gutter-sm">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-4 w-36" />
        </Card>
      </div>
    </div>
  );
}

interface DashboardEmptyProps {
  onSelectRaceTab: () => void;
  onRestoreDemo: () => void;
}

export function DashboardEmpty({
  onSelectRaceTab,
  onRestoreDemo,
}: DashboardEmptyProps) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="hidden lg:block">
        <h1 className="font-headline text-display-lg text-on-surface">Dashboard</h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Vòng chuẩn bị: Races đặt yêu cầu → Training xếp bài → Dashboard đo khoảng cách.
        </p>
      </div>
      <EmptyState
        icon={<Activity className="w-7 h-7" />}
        title="Chưa có dữ liệu tiến độ cho giải 100M"
        description="Hãy chọn một giải trail mục tiêu trong mục Races và đồng bộ buổi tập từ Coros MCP để Blazzie tính khoảng cách km và m D+ còn thiếu."
        actionLabel="Chọn Race mục tiêu"
        onAction={onSelectRaceTab}
        secondaryLabel="Nạp lại dữ liệu mẫu"
        onSecondary={onRestoreDemo}
      />
    </div>
  );
}
