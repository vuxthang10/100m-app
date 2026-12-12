'use client';

import React from 'react';
import {
  Activity,
  CalendarRange,
  Mountain,
  Flag,
  Radio,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { ActiveTab, useBlazzie } from '@/context/BlazzieContext';

interface AppShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: ActiveTab;
  label: string;
  question: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    question: 'Mình đang ở đâu?',
    icon: Activity,
  },
  {
    id: 'training',
    label: 'Training',
    question: 'Hôm nay tập gì?',
    icon: CalendarRange,
  },
  {
    id: 'races',
    label: 'Races',
    question: 'Mình sắp đối mặt với gì?',
    icon: Mountain,
  },
];

export function AppShell({ children }: AppShellProps) {
  const {
    activeTab,
    setActiveTab,
    targetRace,
    daysToRace,
    plan,
    violations,
    corosStatus,
  } = useBlazzie();

  const pendingSuggestedCount = plan.workouts.filter(
    (w) => w.weekNumber === plan.currentWeekNumber && w.status === 'Suggested'
  ).length;

  const criticalAlertsCount = violations.filter((v) => v.severity === 'critical').length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F4F3EE] text-[#14191F]">
      {/* ================= DESKTOP SIDEBAR (3-TAB LOOP) ================= */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 bg-[#14191F] text-[#F4F3EE] border-r border-[#242C35] z-30">
        {/* Brand */}
        <div className="px-6 pt-6 pb-5 border-b border-[#242C35]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EA580C] flex items-center justify-center shadow-sm">
              <Flame className="w-5 h-5 text-white stroke-[2.4]" />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight leading-none text-white">
                BLAZZIE
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9CA3AF] mt-1">
                100M Trail OS
              </div>
            </div>
          </div>
        </div>

        {/* Target Race Pin */}
        <div className="px-4 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('races')}
            className="w-full text-left p-3.5 rounded-xl bg-[#1E252D] hover:bg-[#262F39] transition-colors border border-[#2D3743]"
          >
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <Flag className="w-3.5 h-3.5 text-[#EA580C]" />
                Target Race
              </span>
              <span className="text-[#EA580C] font-bold">D-{daysToRace}</span>
            </div>
            <div className="mt-1.5 text-sm font-bold text-white truncate">
              {targetRace.shortName}
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs font-mono text-[#CBD5E1]">
              <span>{targetRace.distanceKm} km</span>
              <span className="text-[#475569]">•</span>
              <span>{targetRace.elevationGainM.toLocaleString()}m D+</span>
            </div>
          </button>
        </div>

        {/* 3-Tab Loop Navigation */}
        <nav aria-label="Điều hướng chính 3 mục" className="flex-1 px-4 py-5 space-y-1.5">
          <div className="px-2 pb-2 text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
            Vòng lặp chuẩn bị 100M
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-desktop-${item.id}`}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-start gap-3.5 px-3.5 py-3 rounded-xl text-left transition-all ${
                  isActive
                    ? 'bg-[#EA580C] text-white shadow-sm'
                    : 'text-[#CBD5E1] hover:bg-[#1E252D] hover:text-white'
                }`}
              >
                <Icon
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#94A3B8]'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold tracking-tight">{item.label}</span>
                    {item.id === 'training' && pendingSuggestedCount > 0 && (
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#EA580C]/20 text-[#FB923C]'
                        }`}
                      >
                        {pendingSuggestedCount} duyệt
                      </span>
                    )}
                    {item.id === 'dashboard' && criticalAlertsCount > 0 && (
                      <span
                        className={`flex items-center gap-0.5 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        <AlertTriangle className="w-3 h-3" />
                        {criticalAlertsCount}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs mt-0.5 truncate ${
                      isActive ? 'text-orange-100' : 'text-[#94A3B8]'
                    }`}
                  >
                    {item.question}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom COROS MCP Status Footer */}
        <div className="p-4 border-t border-[#242C35] space-y-2.5">
          <div className="px-3 py-2.5 rounded-xl bg-[#1E252D] border border-[#2D3743]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                COROS MCP
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                {corosStatus.connectionState}
              </span>
            </div>
            <div className="mt-1 text-[11px] text-[#94A3B8] truncate">
              {corosStatus.deviceName}
            </div>
            <div className="mt-1 text-[10px] font-mono text-[#64748B]">
              No Strava AI · Direct MCP
            </div>
          </div>
        </div>
      </aside>

      {/* ================= MOBILE TOP HEADER ================= */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#14191F] text-white border-b border-[#242C35] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#EA580C] flex items-center justify-center">
            <Flame className="w-4 h-4 text-white stroke-[2.4]" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight leading-none">BLAZZIE</div>
            <div className="text-[10px] font-mono text-[#94A3B8] mt-0.5 truncate max-w-[160px]">
              {targetRace.shortName}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded-md bg-[#1E252D] border border-[#2D3743] text-xs font-mono font-bold text-[#FB923C] tabular-nums">
            D-{daysToRace}
          </span>
          <span className="px-2 py-1 rounded-md bg-emerald-500/15 text-emerald-400 text-[11px] font-mono font-semibold">
            {plan.currentPhase}
          </span>
        </div>
      </header>

      {/* ================= MAIN CONTENT VIEWPORT ================= */}
      <main className="flex-1 lg:pl-72 pb-24 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          {children}
        </div>
      </main>

      {/* ================= MOBILE BOTTOM NAVIGATION (3-TAB LOOP) ================= */}
      <nav
        aria-label="Thanh điều hướng di động"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#14191F]/95 backdrop-blur-md border-t border-[#242C35] px-2 pt-2 pb-2.5"
      >
        <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-mobile-${item.id}`}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
                  isActive ? 'bg-[#EA580C] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-bold mt-1">{item.label}</span>
                {item.id === 'training' && pendingSuggestedCount > 0 && !isActive && (
                  <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-[#EA580C] text-white text-[10px] font-mono font-bold flex items-center justify-center">
                    {pendingSuggestedCount}
                  </span>
                )}
                {item.id === 'dashboard' && criticalAlertsCount > 0 && !isActive && (
                  <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                    {criticalAlertsCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
