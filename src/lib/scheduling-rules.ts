import {
  DayOfWeek,
  InjuryLog,
  MuscleGroupId,
  SchedulingConstraintViolation,
  TrainingPhase,
  TrainingPlan,
  Workout,
} from '@/types';

const DAY_ORDER: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const PHASE_ORDER: TrainingPhase[] = ['Base', 'Build', 'Peak', 'Taper'];
const REQUIRED_TRAIL_MUSCLES: MuscleGroupId[] = [
  'quads',
  'hamstrings',
  'glutes',
  'calves',
  'ankles',
  'core',
];

export const MUSCLE_LABELS_VI: Record<MuscleGroupId, string> = {
  quads: 'Đùi trước (Quads)',
  hamstrings: 'Gân kheo (Hamstrings)',
  glutes: 'Cơ mông (Glutes)',
  calves: 'Bắp chân (Calves)',
  ankles: 'Cổ chân & Achilles',
  knees: 'Gối & Dải chậu chày',
  hips: 'Hông & Gập hông',
  core: 'Core & Lưng dưới',
};

export function getDayIndex(day: DayOfWeek): number {
  return DAY_ORDER.indexOf(day);
}

/**
 * Checks if a workout qualifies as Heavy Leg Strength that violates the Hard Rule
 * when placed immediately before a Long Run.
 */
export function isHeavyLegWorkout(workout: Workout): boolean {
  if (workout.isHeavyLegStrength) return true;
  if (workout.category !== 'Strength') return false;
  const lowerBodyMuscles: MuscleGroupId[] = ['quads', 'hamstrings', 'glutes', 'calves'];
  const targetsLegs = workout.targetMuscles.some((m) => lowerBodyMuscles.includes(m));
  return targetsLegs && workout.intensity === 'High';
}

/**
 * Validates the current week's workouts + training history + active injuries
 * against Blazzie's AI Scheduling Constraints.
 */
export function evaluateSchedulingConstraints(
  plan: TrainingPlan,
  weekNumber: number,
  injuries: InjuryLog[]
): SchedulingConstraintViolation[] {
  const violations: SchedulingConstraintViolation[] = [];
  const weekWorkouts = plan.workouts.filter(
    (w) => w.weekNumber === weekNumber && w.status !== 'Dismissed'
  );

  // 1. HARD RULE: No Heavy Leg Strength immediately before a Long Run
  const longRuns = weekWorkouts.filter(
    (w) => w.category === 'Long Run' || (w.category === 'Trail Run' && w.plannedDistanceKm >= 25)
  );
  const heavyLegSessions = weekWorkouts.filter(isHeavyLegWorkout);

  for (const longRun of longRuns) {
    const lrIdx = getDayIndex(longRun.dayOfWeek);
    for (const legSession of heavyLegSessions) {
      const legIdx = getDayIndex(legSession.dayOfWeek);
      if (legIdx === lrIdx - 1) {
        violations.push({
          id: `hard-rule-${legSession.id}-${longRun.id}`,
          code: 'HEAVY_LEG_BEFORE_LONG_RUN',
          severity: 'critical',
          title: 'Vi phạm Hard Rule: Tập chân nặng ngay trước Long Run',
          message: `"${legSession.title}" (${legSession.dayOfWeek}) đang xếp sát trước "${longRun.title}" (${longRun.dayOfWeek}). Cơ tứ đầu và gân kheo chưa kịp phục hồi sẽ làm tăng mạnh nguy cơ chấn thương khi đổ dốc dài.`,
          affectedWorkoutIds: [legSession.id, longRun.id],
          suggestedActionLabel: 'Dời sang Thứ 4 hoặc Thứ 5',
        });
      }
    }
  }

  // 2. Weekly volume ramp cap (compare current active/approved+suggested planned km vs previous week actual/planned)
  const currentWeekKm = weekWorkouts.reduce(
    (sum, w) => sum + (w.actualLog?.actualDistanceKm ?? w.plannedDistanceKm),
    0
  );
  const prevWeekHistory = plan.weeklyHistory.find((h) => h.weekNumber === weekNumber - 1);
  if (prevWeekHistory && !prevWeekHistory.isDeload) {
    const prevKm = prevWeekHistory.actualDistanceKm ?? prevWeekHistory.plannedDistanceKm;
    if (prevKm > 0) {
      const rampPct = ((currentWeekKm - prevKm) / prevKm) * 100;
      if (rampPct > plan.maxWeeklyVolumeRampPct) {
        violations.push({
          id: `volume-cap-w${weekNumber}`,
          code: 'VOLUME_CAP_EXCEEDED',
          severity: 'warning',
          title: `Cảnh báo tăng sốc Volume (+${rampPct.toFixed(1)}%)`,
          message: `Tổng khối lượng tuần ${weekNumber} (${currentWeekKm.toFixed(1)} km) tăng vượt ngưỡng an toàn +${plan.maxWeeklyVolumeRampPct}% so với tuần ${weekNumber - 1} (${prevKm.toFixed(1)} km). Nên cắt giảm nhẹ hoặc chuyển 1 buổi sang phục hồi.`,
          suggestedActionLabel: 'Giảm 10% volume tuần này',
        });
      }
    }
  }

  // 3. Active Injury / Red Flag Deload Warning
  const activeInjuries = injuries.filter((inj) => inj.status === 'Active');
  if (activeInjuries.length > 0) {
    const hasRedFlags = activeInjuries.some((i) => i.redFlags.length > 0);
    const maxPain = Math.max(...activeInjuries.map((i) => i.painLevel));
    const maxDeload = Math.max(...activeInjuries.map((i) => i.recommendedDeloadPct));
    const affectedLabels = activeInjuries
      .map((i) => `${MUSCLE_LABELS_VI[i.muscleGroupId]} (đau ${i.painLevel}/10)`)
      .join(', ');

    violations.push({
      id: 'active-injury-deload',
      code: 'ACTIVE_INJURY_DELOAD',
      severity: hasRedFlags || maxPain >= 6 ? 'critical' : 'warning',
      title: hasRedFlags
        ? 'Cảnh báo Red Flag chấn thương — Cần giảm tải ngay & khám chuyên khoa'
        : 'Đang có vùng đau/chấn thương kích hoạt',
      message: `Ghi nhận triệu chứng tại: ${affectedLabels}. Khuyến nghị giảm ít nhất ${maxDeload}% khối lượng tuần này và thay các bài tốc độ/đổ dốc gắt bằng phục hồi. (Lưu ý: Blazzie không đưa ra chẩn đoán y khoa).`,
      suggestedActionLabel: `Áp dụng giảm tải -${maxDeload}%`,
    });
  }

  // 4. Trail Muscle Group Coverage Check
  const coveredMuscles = new Set<MuscleGroupId>();
  for (const w of weekWorkouts) {
    for (const m of w.targetMuscles) {
      coveredMuscles.add(m);
    }
  }
  const missingMuscles = REQUIRED_TRAIL_MUSCLES.filter((m) => !coveredMuscles.has(m));
  if (missingMuscles.length > 0) {
    violations.push({
      id: `muscle-gap-w${weekNumber}`,
      code: 'MUSCLE_COVERAGE_GAP',
      severity: 'info',
      title: 'Thiếu nhóm cơ bổ trợ đặc thù chạy trail',
      message: `Tuần ${weekNumber} chưa tác động trực tiếp vào: ${missingMuscles
        .map((m) => MUSCLE_LABELS_VI[m])
        .join(', ')}. Bổ sung 15 phút bài tập bổ trợ trong sơ đồ Anatomy.`,
    });
  }

  // 5. Deload week cadence check (mandatory deload every 4 weeks)
  const recentWeeks = plan.weeklyHistory.filter(
    (w) => w.weekNumber <= weekNumber && w.weekNumber > weekNumber - plan.deloadFrequencyWeeks
  );
  const hasDeloadInWindow = recentWeeks.some((w) => w.isDeload);
  if (recentWeeks.length >= plan.deloadFrequencyWeeks && !hasDeloadInWindow) {
    violations.push({
      id: `missing-deload-w${weekNumber}`,
      code: 'MISSING_DELOAD_WEEK',
      severity: 'warning',
      title: 'Chưa có tuần giảm tải (Deload Week)',
      message: `Bạn đã tập liên tục ${plan.deloadFrequencyWeeks} tuần không có tuần Deload. Cần giảm 25–35% volume vào tuần kế tiếp để thích nghi gân cơ cho cự ly 100M.`,
    });
  }

  // 6. Periodization check (Base -> Build -> Peak -> Taper order)
  const currentPhaseIdx = PHASE_ORDER.indexOf(plan.currentPhase);
  const mismatchedPhaseWorkouts = weekWorkouts.filter((w) => {
    if (!w.externalTags) return false;
    return !w.externalTags.suitablePhases.includes(plan.currentPhase);
  });
  if (mismatchedPhaseWorkouts.length > 0 && currentPhaseIdx >= 0) {
    violations.push({
      id: `phase-mismatch-w${weekNumber}`,
      code: 'PHASE_MISMATCH',
      severity: 'info',
      title: `Bài tập ngoài giai đoạn ${plan.currentPhase}`,
      message: `${mismatchedPhaseWorkouts.length} bài tập nhập từ bên ngoài không khớp tối ưu với phân kỳ ${plan.currentPhase}. Hãy cân nhắc điều chỉnh độ nặng.`,
      affectedWorkoutIds: mismatchedPhaseWorkouts.map((w) => w.id),
    });
  }

  return violations;
}

/**
 * Finds the safest available day in the week to relocate a Heavy Leg Strength workout
 * so it sits at least 2 days away from any Long Run.
 */
export function findSafeDayForHeavyLeg(workouts: Workout[], weekNumber: number): DayOfWeek {
  const weekWorkouts = workouts.filter(
    (w) => w.weekNumber === weekNumber && w.status !== 'Dismissed'
  );
  const longRunIndices = weekWorkouts
    .filter((w) => w.category === 'Long Run' || w.plannedDistanceKm >= 25)
    .map((w) => getDayIndex(w.dayOfWeek));

  const preferredOrder: DayOfWeek[] = ['Wed', 'Thu', 'Tue', 'Mon', 'Fri'];
  for (const candidate of preferredOrder) {
    const idx = getDayIndex(candidate);
    const tooCloseToLongRun = longRunIndices.some(
      (lrIdx) => idx === lrIdx - 1 || idx === lrIdx
    );
    if (!tooCloseToLongRun) {
      return candidate;
    }
  }
  return 'Wed';
}
