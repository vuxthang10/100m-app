'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  CorosSyncStatus,
  DayOfWeek,
  InjuryLog,
  MuscleGroupId,
  Race,
  RaceReview,
  RaceVerdict,
  SchedulingConstraintViolation,
  TrainingPlan,
  Workout,
  WorkoutActualLog,
} from '@/types';
import { MOCK_RACES } from '@/data/mock-races';
import { buildCumulativeHistory, INITIAL_TRAINING_PLAN } from '@/data/mock-training';
import { INITIAL_INJURY_LOGS } from '@/data/mock-anatomy';
import { evaluateSchedulingConstraints, findSafeDayForHeavyLeg } from '@/lib/scheduling-rules';
import { computeRaceVerdict } from '@/lib/review-parser';
import { ParsedGpxSummary } from '@/lib/gpx-parser';

export type ActiveTab = 'dashboard' | 'training' | 'races';

interface BlazzieContextValue {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  races: Race[];
  targetRace: Race;
  targetRaceVerdict: RaceVerdict;
  daysToRace: number;
  setTargetRace: (raceId: string) => void;
  updateRaceGpx: (raceId: string, parsedGpx: ParsedGpxSummary) => void;
  addRaceReview: (raceId: string, review: RaceReview) => void;
  addCustomRace: (race: Race) => void;
  plan: TrainingPlan;
  selectedWeek: number;
  setSelectedWeek: (week: number) => void;
  todayWorkout: Workout | undefined;
  activeWorkoutId: string | null;
  setActiveWorkoutId: (id: string | null) => void;
  openTodayWorkoutLog: () => void;
  approveWorkout: (workoutId: string) => void;
  dismissWorkout: (workoutId: string) => void;
  swapWorkout: (
    workoutId: string,
    updates: Partial<
      Pick<
        Workout,
        | 'dayOfWeek'
        | 'title'
        | 'category'
        | 'intensity'
        | 'plannedDistanceKm'
        | 'plannedElevationGainM'
        | 'plannedDurationMin'
        | 'description'
        | 'isHeavyLegStrength'
      >
    >
  ) => void;
  autoResolveHeavyLegConflict: (workoutId: string) => void;
  logWorkoutActual: (workoutId: string, log: WorkoutActualLog) => void;
  addWorkoutToPlan: (workout: Workout) => void;
  applyInjuryDeload: (deloadPct: number) => void;
  injuries: InjuryLog[];
  addInjuryLog: (entry: Omit<InjuryLog, 'id' | 'loggedAt'>) => void;
  resolveInjuryLog: (id: string) => void;
  selectedMuscleId: MuscleGroupId;
  setSelectedMuscleId: (muscle: MuscleGroupId) => void;
  violations: SchedulingConstraintViolation[];
  corosStatus: CorosSyncStatus;
  isSyncingCoros: boolean;
  lastSyncMessage: string | null;
  triggerCorosSync: () => Promise<void>;
}

const BlazzieContext = createContext<BlazzieContextValue | null>(null);

const INITIAL_COROS_STATUS: CorosSyncStatus = {
  provider: 'COROS_MCP',
  mcpEndpoint: 'mcp://coros-training-hub.local/v1',
  connectionState: 'connected',
  deviceName: 'COROS VERTIX 2S (Alpine)',
  athleteHandle: 'minh.trail100m',
  lastSyncedAt: '2026-12-11T06:42:00+07:00',
  syncedActivitiesCount: 48,
  trainingLoad7d: 782,
  baseFitness: 84,
  fatigueIndex: 71,
  stravaAiBlocked: true,
};

function recomputePlanHistory(plan: TrainingPlan, workouts: Workout[]): TrainingPlan {
  const updatedRows = plan.weeklyHistory.map((row) => {
    const weekWorkouts = workouts.filter(
      (w) => w.weekNumber === row.weekNumber && w.status !== 'Dismissed'
    );
    if (weekWorkouts.length === 0) {
      return {
        weekNumber: row.weekNumber,
        phase: row.phase,
        isDeload: row.isDeload,
        plannedDistanceKm: row.plannedDistanceKm,
        actualDistanceKm: row.actualDistanceKm,
        plannedElevationM: row.plannedElevationM,
        actualElevationM: row.actualElevationM,
      };
    }

    const plannedDistanceKm = Number(
      weekWorkouts.reduce((s, w) => s + w.plannedDistanceKm, 0).toFixed(1)
    );
    const plannedElevationM = Math.round(
      weekWorkouts.reduce((s, w) => s + w.plannedElevationGainM, 0)
    );
    const completed = weekWorkouts.filter((w) => w.actualLog);
    const actualDistanceKm =
      completed.length > 0
        ? Number(
            completed
              .reduce((s, w) => s + (w.actualLog?.actualDistanceKm ?? 0), 0)
              .toFixed(1)
          )
        : row.actualDistanceKm;
    const actualElevationM =
      completed.length > 0
        ? Math.round(
            completed.reduce((s, w) => s + (w.actualLog?.actualElevationGainM ?? 0), 0)
          )
        : row.actualElevationM;

    return {
      weekNumber: row.weekNumber,
      phase: row.phase,
      isDeload: row.isDeload,
      plannedDistanceKm,
      actualDistanceKm,
      plannedElevationM,
      actualElevationM,
    };
  });

  return {
    ...plan,
    workouts,
    weeklyHistory: buildCumulativeHistory(updatedRows),
  };
}

export function BlazzieProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [races, setRaces] = useState<Race[]>(MOCK_RACES);
  const [plan, setPlan] = useState<TrainingPlan>(() =>
    recomputePlanHistory(INITIAL_TRAINING_PLAN, INITIAL_TRAINING_PLAN.workouts)
  );
  const [selectedWeek, setSelectedWeek] = useState<number>(INITIAL_TRAINING_PLAN.currentWeekNumber);
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const [injuries, setInjuries] = useState<InjuryLog[]>(INITIAL_INJURY_LOGS);
  const [selectedMuscleId, setSelectedMuscleId] = useState<MuscleGroupId>('quads');
  const [corosStatus, setCorosStatus] = useState<CorosSyncStatus>(INITIAL_COROS_STATUS);
  const [isSyncingCoros, setIsSyncingCoros] = useState(false);
  const [lastSyncMessage, setLastSyncMessage] = useState<string | null>(null);

  const targetRace = useMemo(
    () => races.find((r) => r.isTarget) ?? races[0],
    [races]
  );

  const targetRaceVerdict = useMemo(
    () => computeRaceVerdict(targetRace),
    [targetRace]
  );

  const daysToRace = useMemo(() => {
    const today = new Date('2026-12-11T00:00:00Z');
    const raceDay = new Date(`${targetRace.raceDate}T00:00:00Z`);
    const diffMs = raceDay.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }, [targetRace.raceDate]);

  const todayWorkout = useMemo(
    () =>
      plan.workouts.find(
        (w) => w.weekNumber === plan.currentWeekNumber && w.dayOfWeek === 'Fri'
      ) ?? plan.workouts.find((w) => w.weekNumber === plan.currentWeekNumber),
    [plan.workouts, plan.currentWeekNumber]
  );

  const violations = useMemo(
    () => evaluateSchedulingConstraints(plan, selectedWeek, injuries),
    [plan, selectedWeek, injuries]
  );

  const setTargetRace = useCallback((raceId: string) => {
    setRaces((prev) =>
      prev.map((r) => ({
        ...r,
        isTarget: r.id === raceId,
      }))
    );
    const chosen = races.find((r) => r.id === raceId);
    if (chosen) {
      setPlan((prev) => ({
        ...prev,
        targetRaceId: chosen.id,
        planName: `Giáo án 16 tuần ${chosen.shortName} — ${prev.currentPhase}`,
      }));
    }
  }, [races]);

  const updateRaceGpx = useCallback((raceId: string, parsedGpx: ParsedGpxSummary) => {
    setRaces((prev) =>
      prev.map((r) =>
        r.id === raceId
          ? {
              ...r,
              gpxFileName: parsedGpx.fileName,
              distanceKm: parsedGpx.distanceKm,
              elevationGainM: parsedGpx.elevationGainM,
              elevationLossM: parsedGpx.elevationLossM,
              maxAltitudeM: parsedGpx.maxAltitudeM,
              gpxProfile: parsedGpx.profile,
            }
          : r
      )
    );
  }, []);

  const addRaceReview = useCallback((raceId: string, review: RaceReview) => {
    setRaces((prev) =>
      prev.map((r) =>
        r.id === raceId
          ? {
              ...r,
              reviews: [review, ...r.reviews],
            }
          : r
      )
    );
  }, []);

  const addCustomRace = useCallback((race: Race) => {
    setRaces((prev) => [race, ...prev]);
  }, []);

  const openTodayWorkoutLog = useCallback(() => {
    setSelectedWeek(plan.currentWeekNumber);
    setActiveTab('training');
    if (todayWorkout) {
      setActiveWorkoutId(todayWorkout.id);
    }
  }, [plan.currentWeekNumber, todayWorkout]);

  const approveWorkout = useCallback((workoutId: string) => {
    setPlan((prev) => {
      const updated = prev.workouts.map((w) =>
        w.id === workoutId ? { ...w, status: 'Approved' as const } : w
      );
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const dismissWorkout = useCallback((workoutId: string) => {
    setPlan((prev) => {
      const updated = prev.workouts.map((w) =>
        w.id === workoutId ? { ...w, status: 'Dismissed' as const } : w
      );
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const swapWorkout = useCallback(
    (
      workoutId: string,
      updates: Partial<
        Pick<
          Workout,
          | 'dayOfWeek'
          | 'title'
          | 'category'
          | 'intensity'
          | 'plannedDistanceKm'
          | 'plannedElevationGainM'
          | 'plannedDurationMin'
          | 'description'
          | 'isHeavyLegStrength'
        >
      >
    ) => {
      setPlan((prev) => {
        const updated: Workout[] = prev.workouts.map((w) =>
          w.id === workoutId
            ? {
                ...w,
                ...updates,
                status: w.status === 'Completed' ? ('Completed' as const) : ('Approved' as const),
              }
            : w
        );
        return recomputePlanHistory(prev, updated);
      });
    },
    []
  );

  const autoResolveHeavyLegConflict = useCallback((workoutId: string) => {
    setPlan((prev) => {
      const target = prev.workouts.find((w) => w.id === workoutId);
      if (!target) return prev;
      const safeDay: DayOfWeek = findSafeDayForHeavyLeg(prev.workouts, target.weekNumber);
      const updated = prev.workouts.map((w) =>
        w.id === workoutId
          ? {
              ...w,
              dayOfWeek: safeDay,
              status: 'Approved' as const,
              aiReason: `Đã dời tự động sang ${safeDay} để tuân thủ Hard Rule (cách Long Run >= 48h).`,
            }
          : w
      );
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const logWorkoutActual = useCallback((workoutId: string, log: WorkoutActualLog) => {
    setPlan((prev) => {
      const updated = prev.workouts.map((w) =>
        w.id === workoutId
          ? {
              ...w,
              status: 'Completed' as const,
              actualLog: log,
            }
          : w
      );
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const addWorkoutToPlan = useCallback((workout: Workout) => {
    setPlan((prev) => {
      const updated = [...prev.workouts, workout];
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const applyInjuryDeload = useCallback((deloadPct: number) => {
    const factor = Math.max(0.5, 1 - deloadPct / 100);
    setPlan((prev) => {
      const updated = prev.workouts.map((w) => {
        if (w.weekNumber !== prev.currentWeekNumber || w.status === 'Completed' || w.status === 'Dismissed') {
          return w;
        }
        return {
          ...w,
          plannedDistanceKm: Number((w.plannedDistanceKm * factor).toFixed(1)),
          plannedElevationGainM: Math.round(w.plannedElevationGainM * factor),
          plannedDurationMin: Math.round(w.plannedDurationMin * factor),
          intensity: w.intensity === 'High' ? ('Moderate' as const) : w.intensity,
          aiReason: `Đã áp dụng giảm tải an toàn -${deloadPct}% do cảnh báo triệu chứng chấn thương.`,
        };
      });
      return recomputePlanHistory(prev, updated);
    });
  }, []);

  const addInjuryLog = useCallback((entry: Omit<InjuryLog, 'id' | 'loggedAt'>) => {
    const newEntry: InjuryLog = {
      ...entry,
      id: `inj-${Date.now()}`,
      loggedAt: new Date().toISOString(),
    };
    setInjuries((prev) => [newEntry, ...prev]);
  }, []);

  const resolveInjuryLog = useCallback((id: string) => {
    setInjuries((prev) =>
      prev.map((inj) => (inj.id === id ? { ...inj, status: 'Resolved' as const } : inj))
    );
  }, []);

  const triggerCorosSync = useCallback(async () => {
    setIsSyncingCoros(true);
    setCorosStatus((prev) => ({ ...prev, connectionState: 'syncing' }));
    try {
      let data: {
        status: CorosSyncStatus;
        message: string;
        newActivities?: Array<{
          corosActivityId: string;
          distanceKm: number;
          elevationGainM: number;
          durationMin: number;
          avgHeartRateBpm?: number;
          deviceModel: string;
          startTime: string;
        }>;
      } | null = null;

      try {
        const res = await fetch('/api/coros/sync', { method: 'POST' });
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.includes('application/json')) {
          data = await res.json();
        }
      } catch {
        // Fallback below
      }

      if (!data) {
        const { corosMcpAdapter } = await import('@/lib/coros-mcp-adapter');
        data = await corosMcpAdapter.syncRecentWorkouts();
      }

      setCorosStatus(data.status);
      setLastSyncMessage(data.message);

      if (data.newActivities && data.newActivities.length > 0) {
        const latest = data.newActivities[0];
        setPlan((prev) => {
          const fri = prev.workouts.find(
            (w) => w.weekNumber === prev.currentWeekNumber && w.dayOfWeek === 'Fri'
          );
          if (fri && !fri.actualLog) {
            const updated = prev.workouts.map((w) =>
              w.id === fri.id
                ? {
                    ...w,
                    status: 'Completed' as const,
                    actualLog: {
                      actualDistanceKm: latest.distanceKm,
                      actualElevationGainM: latest.elevationGainM,
                      actualDurationMin: latest.durationMin,
                      rpe: 7,
                      notes: `Tự động đồng bộ từ ${latest.deviceModel} qua COROS MCP (HR TB: ${latest.avgHeartRateBpm ?? 150} bpm).`,
                      loggedAt: latest.startTime,
                      source: 'CorosMCP' as const,
                      corosActivityId: latest.corosActivityId,
                    },
                  }
                : w
            );
            return recomputePlanHistory(prev, updated);
          }
          return prev;
        });
      }
    } catch {
      setCorosStatus((prev) => ({ ...prev, connectionState: 'error' }));
      setLastSyncMessage('Không thể kết nối COROS MCP. Vui lòng thử lại.');
    } finally {
      setIsSyncingCoros(false);
    }
  }, []);

  return (
    <BlazzieContext.Provider
      value={{
        activeTab,
        setActiveTab,
        races,
        targetRace,
        targetRaceVerdict,
        daysToRace,
        setTargetRace,
        updateRaceGpx,
        addRaceReview,
        addCustomRace,
        plan,
        selectedWeek,
        setSelectedWeek,
        todayWorkout,
        activeWorkoutId,
        setActiveWorkoutId,
        openTodayWorkoutLog,
        approveWorkout,
        dismissWorkout,
        swapWorkout,
        autoResolveHeavyLegConflict,
        logWorkoutActual,
        addWorkoutToPlan,
        applyInjuryDeload,
        injuries,
        addInjuryLog,
        resolveInjuryLog,
        selectedMuscleId,
        setSelectedMuscleId,
        violations,
        corosStatus,
        isSyncingCoros,
        lastSyncMessage,
        triggerCorosSync,
      }}
    >
      {children}
    </BlazzieContext.Provider>
  );
}

export function useBlazzie() {
  const ctx = useContext(BlazzieContext);
  if (!ctx) {
    throw new Error('useBlazzie must be used within BlazzieProvider');
  }
  return ctx;
}
