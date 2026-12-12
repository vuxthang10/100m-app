'use client';

import React from 'react';
import { Calendar, Flag, LayoutDashboard, Mountain } from 'lucide-react';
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
  mobileSubtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    mobileSubtitle: 'Mình đang ở đâu?',
    icon: LayoutDashboard,
  },
  {
    id: 'training',
    label: 'Training',
    mobileSubtitle: 'Hôm nay tập gì?',
    icon: Calendar,
  },
  {
    id: 'races',
    label: 'Races',
    mobileSubtitle: 'Sắp đối mặt với gì?',
    icon: Flag,
  },
];

const VIEW_MODE_OPTIONS: Array<{ id: ViewMode; label: string }> = [
  { id: 'ready', label: 'Dữ liệu' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Trống' },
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
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* ================= SHARED DESKTOP TOP NAVIGATION BAR (100% matching Stitch *_desktop/code.html) ================= */}
      <header className="hidden md:block sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant px-gutter-lg py-gutter-sm">
        <div className="max-w-[1160px] mx-auto flex items-center justify-between gap-gutter-lg">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center gap-gutter-sm shrink-0 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-[12px] bg-primary text-on-primary inline-flex items-center justify-center">
              <Mountain className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface leading-tight">
                100M Trail
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                Blazzie · Chuẩn bị 100 Mile
              </span>
            </div>
          </button>

          {/* Center: 3-Item Loop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="flex items-center gap-gutter-xs bg-surface-container p-gutter-xs rounded-[12px] border border-outline-variant"
          >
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
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-[6px] font-label text-label-md transition-colors duration-100 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Target Countdown + Coros MCP Status */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('races')}
              className="hidden lg:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant hover:border-primary font-mono text-mono-sm text-on-surface tabular-nums cursor-pointer transition-colors duration-100"
            >
              <span>
                {targetRace.shortCode} · {targetRace.daysCountdown}d
              </span>
            </button>
            <Badge
              variant="success"
              dot
              title="Vertix 2S · Không dùng Strava API cho phần AI"
            >
              <span>{corosSyncLabel}</span>
            </Badge>
          </div>
        </div>
      </header>

      {/* ================= SHARED MOBILE TOP HEADER (100% matching Stitch *_mobile/code.html) ================= */}
      <header className="md:hidden sticky top-0 z-30 bg-surface border-b border-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <span className="w-8 h-8 rounded-[12px] bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <Mountain className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-on-surface leading-tight truncate">
              100M Trail
            </span>
            <span className="font-label text-label-sm text-on-surface-variant truncate">
              {activeMeta.mobileSubtitle}
            </span>
          </div>
        </div>
        <Badge variant="success" dot>
          <span>{corosSyncLabel}</span>
        </Badge>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-lg pb-24 md:pb-gutter-xl">
        <div
          className={`mx-auto ${
            activeTab === 'dashboard' ? 'max-w-[1000px]' : 'max-w-[1040px]'
          }`}
        >
          {children}

          {/* Subtle bottom UI Preview State Switcher (unobtrusive, out of Stitch Header) */}
          <footer className="mt-gutter-xl pt-gutter-md border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-sm text-label-sm text-on-surface-variant">
            <span className="font-mono">Blazzie · 100M Trail Alpine Forest</span>
            <div className="flex items-center gap-gutter-xs">
              <span>Trạng thái UI:</span>
              <div
                role="group"
                aria-label="Chuyển trạng thái hiển thị UI"
                className="inline-flex bg-surface-container p-0.5 rounded-[8px] border border-outline-variant gap-0.5"
              >
                {VIEW_MODE_OPTIONS.map((opt) => {
                  const active = viewMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      id={`view-mode-${opt.id}`}
                      type="button"
                      onClick={() => onChangeViewMode(opt.id)}
                      className={`px-2 py-0.5 rounded-[6px] font-label text-label-sm transition-colors duration-100 cursor-pointer ${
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
          </footer>
        </div>
      </main>

      {/* ================= SHARED MOBILE BOTTOM NAVIGATION (100% matching Stitch *_mobile/code.html) ================= */}
      <nav
        aria-label="Điều hướng chính Mobile"
        className="md:hidden fixed bottom-0 inset-x-0 bg-surface-container-lowest border-t border-outline-variant z-40 grid grid-cols-3"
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
              className={`flex flex-col items-center justify-center py-gutter-sm gap-gutter-xs font-label transition-colors duration-100 cursor-pointer ${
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
