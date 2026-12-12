'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { AppLayout, ThemeChoice } from '@/components/layout/AppLayout';
import { DashboardFeature } from '@/features/dashboard/DashboardFeature';
import { RacesFeature } from '@/features/races/RacesFeature';
import { TrainingFeature } from '@/features/training/TrainingFeature';
import {
  DASHBOARD_MOCK,
  MockRaceItem,
  MockTrainingWorkout,
  NavTabId,
  RACES_MOCK,
  TRAINING_WORKOUTS_MOCK,
  ViewMode,
} from '@/data/mockData';

function subscribeColorScheme(cb: () => void) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getSystemDarkSnapshot() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTabId>('dashboard');
  const [targetRaceId, setTargetRaceId] = useState<MockRaceItem['id']>('utmb');
  const [viewMode, setViewMode] = useState<ViewMode>('ready');
  const [workouts, setWorkouts] = useState<MockTrainingWorkout[]>(TRAINING_WORKOUTS_MOCK);
  const [openLogWorkoutId, setOpenLogWorkoutId] = useState<string | null>(null);
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>('system');

  const systemDark = useSyncExternalStore(
    subscribeColorScheme,
    getSystemDarkSnapshot,
    () => false
  );

  // Sync URL query params (?tab=training|races, ?state=loading|empty|error, ?theme=dark|light)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam === 'dashboard' || tabParam === 'training' || tabParam === 'races') {
        setActiveTab(tabParam);
      }
      const stateParam = params.get('state');
      if (
        stateParam === 'ready' ||
        stateParam === 'loading' ||
        stateParam === 'empty' ||
        stateParam === 'error'
      ) {
        setViewMode(stateParam);
      }
      const themeParam = params.get('theme');
      if (themeParam === 'light' || themeParam === 'dark') {
        setThemeChoice(themeParam);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const effectiveTheme: 'light' | 'dark' =
    themeChoice === 'system' ? (systemDark ? 'dark' : 'light') : themeChoice;

  useEffect(() => {
    const root = document.documentElement;
    if (themeChoice === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeChoice);
    }
  }, [themeChoice]);

  const handleToggleTheme = () => {
    setThemeChoice(effectiveTheme === 'dark' ? 'light' : 'dark');
  };

  const handleApproveWorkout = (id: string) => {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: 'approved', statusLabel: 'Đã duyệt' } : w
      )
    );
  };

  const handleSwapWorkout = (id: string) => {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              title: 'Trail Zone 2 Đồi Nhấp Nhô (Đã đổi)',
              meta: '12.0 km · +480m D+ · Giảm tải gân Achilles',
              distanceKm: 12,
              elevationM: 480,
              status: 'approved',
              statusLabel: 'Đã đổi',
            }
          : w
      )
    );
  };

  const handleDismissWorkout = (id: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const handleLogWorkoutResult = (
    id: string,
    distanceKm: number,
    elevationM: number,
    rpe: number,
    note: string
  ) => {
    setWorkouts((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              distanceKm,
              elevationM,
              rpe,
              note,
              meta: `${distanceKm} km · +${elevationM}m D+ · RPE ${rpe}/10`,
              status: 'completed_coros',
              statusLabel: 'Đã log',
            }
          : w
      )
    );
  };

  const handleAddExternalWorkout = (title: string, meta: string) => {
    setWorkouts((prev) => [
      ...prev,
      {
        id: `web-${prev.length + 1}`,
        shortDay: 'T7',
        dayHeader: 'Thứ Bảy · Bổ trợ (Từ web)',
        title,
        meta,
        distanceKm: 0,
        elevationM: 0,
        status: 'ai_proposed',
        statusLabel: 'AI đề xuất',
      },
    ]);
  };

  const handleOpenLogFromDashboard = (workoutId: string) => {
    setOpenLogWorkoutId(workoutId);
    setActiveTab('training');
  };

  const targetRace =
    RACES_MOCK.find((race) => race.id === targetRaceId) ?? RACES_MOCK[0];

  return (
    <AppLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      corosSyncLabel={DASHBOARD_MOCK.corosSyncLabel}
      viewMode={viewMode}
      onChangeViewMode={setViewMode}
      effectiveTheme={effectiveTheme}
      onToggleTheme={handleToggleTheme}
    >
      {activeTab === 'dashboard' && (
        <DashboardFeature
          targetRace={targetRace}
          workouts={workouts}
          viewMode={viewMode}
          onNavigate={setActiveTab}
          onApproveWorkout={handleApproveWorkout}
          onSwapWorkout={handleSwapWorkout}
          onOpenLogWorkout={handleOpenLogFromDashboard}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}

      {activeTab === 'training' && (
        <TrainingFeature
          workouts={workouts}
          viewMode={viewMode}
          effectiveTheme={effectiveTheme}
          initialOpenLogWorkoutId={openLogWorkoutId}
          onConsumeOpenLogWorkout={() => setOpenLogWorkoutId(null)}
          onApproveWorkout={handleApproveWorkout}
          onSwapWorkout={handleSwapWorkout}
          onDismissWorkout={handleDismissWorkout}
          onLogWorkoutResult={handleLogWorkoutResult}
          onAddExternalWorkout={handleAddExternalWorkout}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}

      {activeTab === 'races' && (
        <RacesFeature
          races={RACES_MOCK}
          targetRaceId={targetRaceId}
          onSetTargetRace={setTargetRaceId}
          viewMode={viewMode}
          effectiveTheme={effectiveTheme}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}
    </AppLayout>
  );
}
