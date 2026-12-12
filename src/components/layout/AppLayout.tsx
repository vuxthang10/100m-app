'use client';

import React from 'react';
import { Calendar, Flag, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { NavTabId, ViewMode } from '@/data/mockData';

export type ThemeChoice = 'system' | 'light' | 'dark';

interface AppLayoutProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  corosSyncLabel: string;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  effectiveTheme: 'light' | 'dark';
  onToggleTheme: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: NavTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'training', label: 'Training', icon: Calendar },
  { id: 'races', label: 'Races', icon: Flag },
];

const VIEW_MODE_OPTIONS: Array<{ id: ViewMode; label: string }> = [
  { id: 'ready', label: 'Dữ liệu' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Trống' },
  { id: 'error', label: 'Lỗi đồng bộ' },
];

export function AppLayout({
  activeTab,
  onSelectTab,
  corosSyncLabel,
  viewMode,
  onChangeViewMode,
  effectiveTheme,
  onToggleTheme,
  children,
}: AppLayoutProps) {
  const isDark = effectiveTheme === 'dark';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ground)] text-[var(--ink)]">
      {/* ================= STICKY ALPINE TOPBAR ================= */}
      <header className="sticky top-0 z-30 bg-[var(--topbar-bg)] text-[var(--topbar-ink)] border-b border-[var(--topbar-border)]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="inline-flex items-center gap-2.5 shrink-0 cursor-pointer border border-transparent rounded-[8px] py-0.5 pr-1.5 text-left"
          >
            <span
              className={`w-7 h-7 rounded-[6px] inline-flex items-center justify-center font-extrabold text-[13px] tracking-tight ${
                isDark
                  ? 'bg-[#E59A28] text-[#171005]'
                  : 'bg-[#C1ECD4] text-[#012D1D]'
              }`}
              aria-hidden="true"
            >
              B
            </span>
            <span className="font-extrabold text-[16px] tracking-[-0.025em] text-[var(--topbar-ink)]">
              Blazzie
            </span>
          </button>

          {/* Desktop 3-Tab Loop */}
          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-desktop-${item.id}`}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`min-h-[34px] px-3.5 py-1.5 rounded-[8px] text-[13px] font-semibold transition-colors duration-100 cursor-pointer border ${
                    isActive
                      ? isDark
                        ? 'bg-[#E59A28] text-[#171005] border-transparent'
                        : 'bg-white text-[#012D1D] border-transparent'
                      : 'border-transparent text-[var(--topbar-muted)] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Status + Theme Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Chuyển sang giao diện Sáng Summit Ridge' : 'Chuyển sang giao diện Tối Night-Stage'}
              title={isDark ? 'Chế độ Sáng (Summit Ridge)' : 'Chế độ Tối (Night-Stage)'}
              className="min-h-[34px] min-w-[34px] px-2.5 py-1 rounded-[8px] border border-white/25 bg-white/10 hover:bg-white/15 text-[var(--topbar-ink)] inline-flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E59A28]" aria-hidden="true" />
                  <span className="hidden sm:inline">Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#C1ECD4]" aria-hidden="true" />
                  <span className="hidden sm:inline">Tối</span>
                </>
              )}
            </button>

            <span
              title={
                viewMode === 'error'
                  ? 'Kết nối Coros MCP tạm gián đoạn · Có thể log thủ công'
                  : viewMode === 'empty'
                    ? 'Chưa đồng bộ dữ liệu từ Coros MCP'
                    : 'Đồng bộ từ Coros Vertix 2S qua Coros MCP · Không dùng Strava API cho AI'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                viewMode === 'error'
                  ? 'bg-[#A73918]/30 border-[#F4A261]/60 text-[#FFD9C4]'
                  : viewMode === 'empty'
                    ? 'bg-white/5 border-white/20 text-[#C1ECD4]/85'
                    : 'bg-white/10 border-white/20 text-[#E2F8EB]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  viewMode === 'error'
                    ? 'bg-[#F4A261]'
                    : viewMode === 'empty'
                      ? 'border border-[#C1ECD4]'
                      : 'bg-[#6EE787]'
                }`}
                aria-hidden="true"
              />
              <span>
                {viewMode === 'error'
                  ? 'Coros · Lỗi'
                  : viewMode === 'empty'
                    ? 'Chưa đồng bộ'
                    : corosSyncLabel}
              </span>
            </span>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 w-full pb-20 md:pb-8">
        {children}

        {/* Quiet Footer: Policy + Reachable UI States */}
        <footer className="max-w-[1280px] mx-auto px-4 md:px-6 mt-8 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-2)]">
          <span className="font-mono tabular-nums">
            Blazzie · 100M Trail · Coros MCP (No Strava AI)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span>Trạng thái:</span>
            <div
              role="group"
              aria-label="Chuyển trạng thái hiển thị UI"
              className="inline-flex flex-wrap bg-[var(--surface-tint)] p-0.5 rounded-[8px] border border-[var(--rule)] gap-0.5"
            >
              {VIEW_MODE_OPTIONS.map((opt) => {
                const active = viewMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    id={`view-mode-${opt.id}`}
                    type="button"
                    onClick={() => onChangeViewMode(opt.id)}
                    className={`min-h-[28px] px-2.5 py-1 rounded-[6px] text-xs font-semibold transition-colors duration-100 cursor-pointer border ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--ink)] border-[var(--rule)]'
                        : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </footer>
      </main>

      {/* ================= MOBILE BOTTOM NAVIGATION ================= */}
      <nav
        aria-label="Điều hướng di động"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-[var(--surface)] border-t border-[var(--rule)] pb-[env(safe-area-inset-bottom)]"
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
              className={`relative min-h-[54px] flex flex-col items-center justify-center gap-1 py-2 text-xs font-bold transition-colors duration-100 cursor-pointer border-t-2 ${
                isActive
                  ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--surface-tint)]/40'
                  : 'border-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
