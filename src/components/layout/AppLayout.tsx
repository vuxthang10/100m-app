'use client';

import React from 'react';
import {
  Calendar,
  Flag,
  LayoutDashboard,
  Mountain,
  Loader2,
  Inbox,
  Database,
} from 'lucide-react';
import { Badge } from '@/components/ui';
import { MockRaceItem, NavTabId, ViewMode } from '@/data/mockData';

interface AppLayoutProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  targetRace: MockRaceItem;
  corosSyncLabel: string;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: NavTabId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    subtitle: 'Mình đang ở đâu?',
    icon: LayoutDashboard,
  },
  {
    id: 'training',
    label: 'Training',
    subtitle: 'Hôm nay tập gì?',
    icon: Calendar,
  },
  {
    id: 'races',
    label: 'Races',
    subtitle: 'Sắp đối mặt với gì?',
    icon: Flag,
  },
];

const VIEW_MODE_OPTIONS: Array<{
  id: ViewMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'ready', label: 'Dữ liệu', icon: Database },
  { id: 'loading', label: 'Loading', icon: Loader2 },
  { id: 'empty', label: 'Trống', icon: Inbox },
];

export function AppLayout({
  activeTab,
  onSelectTab,
  targetRace,
  corosSyncLabel,
  viewMode,
  onChangeViewMode,
  children,
}: AppLayoutProps) {
  const activeMeta = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      {/* ================= DESKTOP FIXED SIDEBAR (240px per Design System) ================= */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[240px] lg:fixed lg:inset-y-0 bg-surface-container-lowest border-r border-outline-variant z-30">
        {/* Brand */}
        <div className="px-gutter-md py-gutter-md border-b border-outline-variant flex items-center gap-gutter-sm">
          <span className="w-9 h-9 rounded bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <Mountain className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-on-surface leading-tight truncate">
              Blazzie
            </span>
            <span className="font-label text-label-sm text-on-surface-variant truncate">
              100M Trail · Alpine
            </span>
          </div>
        </div>

        {/* Target Race Telemetry Chip */}
        <div className="px-gutter-md pt-gutter-md">
          <button
            type="button"
            onClick={() => onSelectTab('races')}
            className="w-full text-left rounded bg-surface-container-low border border-outline-variant hover:border-primary p-gutter-sm transition-colors duration-100"
          >
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Mục tiêu
              </span>
              <span className="font-mono text-mono-sm font-bold text-primary tabular-nums">
                {targetRace.shortCode} · {targetRace.daysCountdown}d
              </span>
            </div>
            <div className="font-headline text-label-lg text-on-surface truncate mt-0.5">
              {targetRace.name}
            </div>
            <div className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {targetRace.distanceKm} km · +{targetRace.elevationGainM.toLocaleString()}m
            </div>
          </button>
        </div>

        {/* 3-Item Loop Navigation */}
        <nav
          aria-label="Điều hướng chính Desktop"
          className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
        >
          <span className="px-gutter-sm pb-gutter-xs font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
            Vòng lặp 100 Mile
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-desktop-${item.id}`}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded text-left transition-colors duration-100 ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg leading-tight">
                    {item.label}
                  </span>
                  <span
                    className={`font-label text-label-sm truncate ${
                      isActive ? 'text-on-primary-container' : 'text-on-surface-variant'
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Preview UI State Switcher + Coros MCP Status */}
        <div className="p-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Trạng thái UI Preview
            </span>
            <div
              role="group"
              aria-label="Chuyển trạng thái hiển thị UI"
              className="grid grid-cols-3 gap-gutter-xs bg-surface-container p-gutter-xs rounded border border-outline-variant"
            >
              {VIEW_MODE_OPTIONS.map((opt) => {
                const active = viewMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    id={`view-mode-${opt.id}`}
                    type="button"
                    onClick={() => onChangeViewMode(opt.id)}
                    className={`py-1 px-1 rounded-sm font-label text-label-sm transition-colors duration-100 ${
                      active
                        ? 'bg-surface-container-lowest text-on-surface font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <Badge
            variant="success"
            dot
            title="Vertix 2S · Không dùng Strava API cho phần AI"
            className="w-full justify-center"
          >
            <span>{corosSyncLabel}</span>
          </Badge>
        </div>
      </aside>

      {/* ================= MOBILE STICKY TOP HEADER (matches _mobile/code.html) ================= */}
      <header className="lg:hidden sticky top-0 z-30 bg-surface border-b border-outline-variant px-gutter-md py-gutter-sm flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="w-8 h-8 rounded bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
              <Mountain className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-on-surface leading-tight truncate">
                Blazzie · 100M Trail
              </span>
              <span className="font-label text-label-sm text-on-surface-variant truncate">
                {activeMeta.subtitle}
              </span>
            </div>
          </div>
          <Badge variant="success" dot>
            <span>{corosSyncLabel}</span>
          </Badge>
        </div>

        {/* Mobile UI State Toggle */}
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-on-surface-variant">
            Chế độ xem:
          </span>
          <div className="inline-flex bg-surface-container p-0.5 rounded border border-outline-variant gap-gutter-xs">
            {VIEW_MODE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = viewMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeViewMode(opt.id)}
                  className={`inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-sm font-label text-label-sm ${
                    active
                      ? 'bg-surface-container-lowest text-on-surface font-semibold'
                      : 'text-on-surface-variant'
                  }`}
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT AREA (max-w 1200px per Design System) ================= */}
      <main className="flex-1 lg:pl-[240px] pb-24 lg:pb-gutter-xl">
        <div className="max-w-[1040px] mx-auto px-gutter-md lg:px-gutter-lg py-gutter-md lg:py-gutter-lg">
          {children}
        </div>
      </main>

      {/* ================= MOBILE FIXED BOTTOM NAVIGATION (3 items) ================= */}
      <nav
        aria-label="Điều hướng chính Mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 bg-surface-container-lowest border-t border-outline-variant z-40 grid grid-cols-3"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-mobile-${item.id}`}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-gutter-sm gap-gutter-xs font-label transition-colors duration-100 ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-label-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
