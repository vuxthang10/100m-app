import React from 'react';
import { Activity, AlertTriangle } from 'lucide-react';
import { Button, EmptyState, Skeleton } from '@/components/ui';

export function DashboardSkeleton() {
  return (
    <div className="flex flex-col" aria-busy="true" aria-label="Đang tải Dashboard">
      <div className="bg-[var(--surface-tint)] border-b border-[var(--rule)] py-7">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3.5 w-44" />
              <Skeleton className="h-9 w-72" />
              <Skeleton className="h-4 w-80 max-w-full" />
            </div>
            <div className="flex gap-6">
              <Skeleton className="h-16 w-28" />
              <Skeleton className="h-16 w-24" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-6 w-full" />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] w-full mx-auto px-4 md:px-6 pt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,0.98fr)] gap-8">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-56" />
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
          <Skeleton className="h-52 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-8 w-64" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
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
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Dashboard</h1>
        <p className="mt-1 text-sm text-[var(--ink-2)]">
          Races đặt yêu cầu → Training xếp bài → Dashboard đo khoảng cách tích luỹ.
        </p>
      </div>
      <EmptyState
        icon={<Activity className="w-6 h-6" />}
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

interface DashboardErrorProps {
  onRetry: () => void;
  onOpenTraining: () => void;
}

export function DashboardError({ onRetry, onOpenTraining }: DashboardErrorProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-8 flex flex-col gap-6">
      <div className="pb-3 border-b border-[var(--rule)]">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Dashboard</h1>
      </div>
      <div
        role="alert"
        className="border-l-[3px] border-l-[var(--danger)] border-y border-r border-[var(--rule)] bg-[var(--surface)] rounded-r-[10px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[var(--danger)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-[var(--ink)]">
              Không thể đồng bộ dữ liệu mới nhất từ Coros MCP
            </h2>
            <p className="text-sm text-[var(--ink-2)] max-w-xl">
              Kết nối Coros MCP tạm thời phản hồi chậm (lần đồng bộ gần nhất cách đây 14 phút). Bạn vẫn có thể log buổi tập thủ công ở mục Training trong lúc thử kết nối lại.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="primary" size="md" onClick={onRetry}>
            Thử đồng bộ lại
          </Button>
          <Button variant="outline" size="md" onClick={onOpenTraining}>
            Log thủ công
          </Button>
        </div>
      </div>
    </div>
  );
}
