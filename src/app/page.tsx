'use client';

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardFeature } from '@/features/dashboard/DashboardFeature';
import { RacesFeature } from '@/features/races/RacesFeature';
import { TrainingFeature } from '@/features/training/TrainingFeature';
import {
  DASHBOARD_MOCK,
  MockRaceItem,
  NavTabId,
  RACES_MOCK,
  ViewMode,
} from '@/data/mockData';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTabId>('dashboard');
  const [targetRaceId, setTargetRaceId] = useState<MockRaceItem['id']>('utmb');
  const [viewMode, setViewMode] = useState<ViewMode>('ready');
  const [openLogOnTraining, setOpenLogOnTraining] = useState(false);

  const targetRace =
    RACES_MOCK.find((race) => race.id === targetRaceId) ?? RACES_MOCK[0];

  const handleOpenTodayWorkout = () => {
    setOpenLogOnTraining(true);
    setActiveTab('training');
  };

  return (
    <AppLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      targetRace={targetRace}
      corosSyncLabel={DASHBOARD_MOCK.corosSyncLabel}
      viewMode={viewMode}
      onChangeViewMode={setViewMode}
    >
      {activeTab === 'dashboard' && (
        <DashboardFeature
          targetRace={targetRace}
          viewMode={viewMode}
          onNavigate={setActiveTab}
          onOpenTodayWorkout={handleOpenTodayWorkout}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}

      {activeTab === 'training' && (
        <TrainingFeature
          viewMode={viewMode}
          initialOpenLogModal={openLogOnTraining}
          onConsumeOpenLogModal={() => setOpenLogOnTraining(false)}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}

      {activeTab === 'races' && (
        <RacesFeature
          races={RACES_MOCK}
          targetRaceId={targetRaceId}
          onSetTargetRace={setTargetRaceId}
          viewMode={viewMode}
          onRestoreDemo={() => setViewMode('ready')}
        />
      )}
    </AppLayout>
  );
}
