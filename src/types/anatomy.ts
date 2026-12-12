import { MuscleGroupId } from './training';

export type RedFlagCode =
  | 'SHARP_ACUTE_PAIN'
  | 'VISIBLE_SWELLING_OR_HEAT'
  | 'UNABLE_TO_BEAR_WEIGHT'
  | 'NUMBNESS_OR_TINGLING'
  | 'REST_OR_NIGHT_PAIN'
  | 'JOINT_INSTABILITY';

export interface RedFlagDefinition {
  code: RedFlagCode;
  label: string;
  detail: string;
}

export interface StrengthExercise {
  id: string;
  name: string;
  setsReps: string;
  trailBenefit: string;
  equipment: string;
  intensity: 'Low' | 'Moderate' | 'High';
  isHeavyLeg: boolean;
}

export interface RecoveryStretch {
  id: string;
  name: string;
  duration: string;
  timing: 'Sau chạy trail' | 'Ngày phục hồi' | 'Trước khi ngủ';
  instruction: string;
}

export interface AnatomyZone {
  id: MuscleGroupId;
  nameVi: string;
  nameEn: string;
  view: 'front' | 'back' | 'both';
  trailRole: string;
  strengthExercises: StrengthExercise[];
  recoveryStretches: RecoveryStretch[];
}

/**
 * InjuryLog strictly captures user-reported symptoms, pain scale, duration, and safety red flags.
 * SAFETY INVARIANT: Blazzie NEVER produces a medical diagnosis or treatment prescription.
 */
export interface InjuryLog {
  id: string;
  muscleGroupId: MuscleGroupId;
  side: 'Trái' | 'Phải' | 'Cả hai' | 'Trung tâm';
  painLevel: number; // 1 - 10
  durationDays: number;
  symptomDescription: string;
  redFlags: RedFlagCode[];
  status: 'Active' | 'Monitoring' | 'Resolved';
  recommendedDeloadPct: number;
  loggedAt: string;
}
