export type TrainingPhase = 'Base' | 'Build' | 'Peak' | 'Taper';

export type WorkoutCategory =
  | 'Trail Run'
  | 'Long Run'
  | 'Road Run'
  | 'Strength'
  | 'Recovery'
  | 'Rest';

export type WorkoutStatus = 'Suggested' | 'Approved' | 'Completed' | 'Dismissed';

export type WorkoutIntensity = 'Low' | 'Moderate' | 'High';

export type MuscleGroupId =
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'ankles'
  | 'knees'
  | 'hips'
  | 'core';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface WorkoutActualLog {
  actualDistanceKm: number;
  actualElevationGainM: number;
  actualDurationMin: number;
  rpe: number; // 1 - 10
  notes: string;
  loggedAt: string;
  source: 'Manual' | 'CorosMCP';
  corosActivityId?: string;
}

export interface ExternalWorkoutTags {
  goal: string;
  muscleGroups: MuscleGroupId[];
  intensity: WorkoutIntensity;
  suitablePhases: TrainingPhase[];
  confidenceNote: string;
}

export interface Workout {
  id: string;
  weekNumber: number;
  dayOfWeek: DayOfWeek;
  date: string; // YYYY-MM-DD
  title: string;
  category: WorkoutCategory;
  status: WorkoutStatus;
  intensity: WorkoutIntensity;
  phase: TrainingPhase;
  plannedDistanceKm: number;
  plannedElevationGainM: number;
  plannedDurationMin: number;
  targetMuscles: MuscleGroupId[];
  isHeavyLegStrength?: boolean;
  description: string;
  coachingCue: string;
  aiReason?: string;
  externalSource?: string;
  externalTags?: ExternalWorkoutTags;
  actualLog?: WorkoutActualLog;
}

export interface WeeklyVolumePoint {
  weekNumber: number;
  label: string;
  phase: TrainingPhase;
  isDeload: boolean;
  plannedDistanceKm: number;
  actualDistanceKm: number | null;
  cumulativePlannedKm: number;
  cumulativeActualKm: number | null;
  plannedElevationM: number;
  actualElevationM: number | null;
  cumulativePlannedElevationM: number;
  cumulativeActualElevationM: number | null;
}

export interface SchedulingConstraintViolation {
  id: string;
  code:
    | 'VOLUME_CAP_EXCEEDED'
    | 'HEAVY_LEG_BEFORE_LONG_RUN'
    | 'MISSING_DELOAD_WEEK'
    | 'MUSCLE_COVERAGE_GAP'
    | 'PHASE_MISMATCH'
    | 'ACTIVE_INJURY_DELOAD';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  affectedWorkoutIds?: string[];
  suggestedActionLabel?: string;
}

export interface TrainingPlan {
  id: string;
  targetRaceId: string;
  planName: string;
  totalWeeks: number;
  currentWeekNumber: number;
  currentPhase: TrainingPhase;
  maxWeeklyVolumeRampPct: number; // e.g., 10%
  deloadFrequencyWeeks: number; // e.g., every 4 weeks
  weeklyHistory: WeeklyVolumePoint[];
  workouts: Workout[];
}
