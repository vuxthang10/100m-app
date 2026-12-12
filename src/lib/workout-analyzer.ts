import {
  ExternalWorkoutTags,
  MuscleGroupId,
  TrainingPhase,
  WorkoutCategory,
  WorkoutIntensity,
} from '@/types';

export interface AnalyzedExternalWorkout {
  suggestedTitle: string;
  suggestedCategory: WorkoutCategory;
  estimatedDurationMin: number;
  estimatedDistanceKm: number;
  estimatedElevationM: number;
  isHeavyLegStrength: boolean;
  tags: ExternalWorkoutTags;
}

/**
 * Analyzes pasted external workout text or URL and assigns the 4 mandatory Blazzie tags
 * BEFORE the workout can be placed into the weekly training calendar:
 * 1. Goal (Mục tiêu)
 * 2. Muscle Groups (Nhóm cơ)
 * 3. Intensity (Độ nặng: Low / Moderate / High)
 * 4. Suitable Phases (Giai đoạn phù hợp: Base / Build / Peak / Taper)
 */
export function analyzeExternalWorkoutInput(input: string): AnalyzedExternalWorkout {
  const cleaned = input.trim();
  const lower = cleaned.toLowerCase();

  // Detect category
  let suggestedCategory: WorkoutCategory = 'Strength';
  if (/(long run|chạy dài|back-to-back|30km|35km|40km|50km|ultra)/i.test(lower)) {
    suggestedCategory = 'Long Run';
  } else if (/(trail|leo dốc|hill repeat|vert|đổ dốc|dốc|núi|power hike)/i.test(lower)) {
    suggestedCategory = 'Trail Run';
  } else if (/(tempo|interval|threshold|track|road|chạy đường bằng|easy run|zone 2)/i.test(lower)) {
    suggestedCategory = 'Road Run';
  } else if (/(giãn cơ|stretch|mobility|yoga|foam roll|phục hồi|recovery)/i.test(lower)) {
    suggestedCategory = 'Recovery';
  }

  // 1. Goal (Mục tiêu)
  let goal = 'Bổ trợ sức mạnh & ổn định chạy trail';
  if (/(leo dốc|vert|hill|uphill|power hike)/i.test(lower)) {
    goal = 'Leo dốc & Sức mạnh bền (Vertical Power)';
  } else if (/(đổ dốc|downhill|eccentric|lệch tâm)/i.test(lower)) {
    goal = 'Chống mỏi đùi khi đổ dốc (Eccentric Durability)';
  } else if (/(interval|vo2|tốc độ|threshold|tempo|speed)/i.test(lower)) {
    goal = 'Tốc độ & Ngưỡng Lactate';
  } else if (/(long run|zone 2|aerobic|sức bền|endurance|ultra)/i.test(lower)) {
    goal = 'Sức bền hiếu khí 100M (Aerobic Endurance)';
  } else if (/(giãn cơ|mobility|recovery|yoga|phục hồi)/i.test(lower)) {
    goal = 'Phục hồi & Giải phóng căng cơ';
  }

  // 2. Muscle Groups (Nhóm cơ)
  const muscles = new Set<MuscleGroupId>();
  if (/(quad|đùi trước|squat|lunge|bulgarian|step-up|đổ dốc|downhill)/i.test(lower)) {
    muscles.add('quads');
  }
  if (/(hamstring|gân kheo|rdl|deadlift|bridge|leo dốc)/i.test(lower)) {
    muscles.add('hamstrings');
  }
  if (/(glute|mông|hip thrust|clamshell|monster walk|leo dốc|step-up)/i.test(lower)) {
    muscles.add('glutes');
  }
  if (/(calf|calves|bắp chân|heel raise|nhón gót|leo dốc|vert)/i.test(lower)) {
    muscles.add('calves');
  }
  if (/(ankle|cổ chân|achilles|balance|thăng bằng|single leg|một chân)/i.test(lower)) {
    muscles.add('ankles');
  }
  if (/(knee|gối|it band|patella|step down)/i.test(lower)) {
    muscles.add('knees');
  }
  if (/(hip|hông|gập hông|pigeon|mobility)/i.test(lower)) {
    muscles.add('hips');
  }
  if (/(core|plank|bụng|lưng dưới|dead bug|bird dog|gậy)/i.test(lower)) {
    muscles.add('core');
  }

  if (muscles.size === 0) {
    if (suggestedCategory === 'Trail Run' || suggestedCategory === 'Long Run') {
      muscles.add('quads');
      muscles.add('glutes');
      muscles.add('calves');
    } else if (suggestedCategory === 'Recovery') {
      muscles.add('hips');
      muscles.add('hamstrings');
      muscles.add('calves');
    } else {
      muscles.add('quads');
      muscles.add('core');
    }
  }

  // 3. Intensity (Độ nặng)
  let intensity: WorkoutIntensity = 'Moderate';
  if (/(nặng|heavy|max|hard|hiit|interval|vo2|all-out|bulgarian|barbell|back squat|deadlift|hill repeat|5x|8x|10x)/i.test(lower)) {
    intensity = 'High';
  } else if (/(nhẹ|easy|zone 2|recovery|phục hồi|giãn cơ|stretch|mobility|yoga|walk)/i.test(lower)) {
    intensity = 'Low';
  }

  // 4. Suitable Phases (Giai đoạn phù hợp)
  let suitablePhases: TrainingPhase[] = ['Base', 'Build'];
  if (suggestedCategory === 'Recovery') {
    suitablePhases = ['Base', 'Build', 'Peak', 'Taper'];
  } else if (intensity === 'High' && suggestedCategory === 'Strength') {
    suitablePhases = ['Base', 'Build'];
  } else if (suggestedCategory === 'Long Run' || /(vert|leo dốc|back-to-back)/i.test(lower)) {
    suitablePhases = ['Build', 'Peak'];
  } else if (intensity === 'Low') {
    suitablePhases = ['Base', 'Build', 'Peak', 'Taper'];
  } else {
    suitablePhases = ['Build', 'Peak'];
  }

  // Extract distance / duration hints if present
  const kmMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*km/i);
  const minMatch = cleaned.match(/(\d+)\s*(?:phút|min|mins|p\b)/i);
  const elevMatch = cleaned.match(/(\d{3,4})\s*m\s*(?:d\+|vert|elevation|độ cao)?/i);

  const estimatedDistanceKm = kmMatch
    ? parseFloat(kmMatch[1])
    : suggestedCategory === 'Long Run'
    ? 32
    : suggestedCategory === 'Trail Run'
    ? 16
    : suggestedCategory === 'Road Run'
    ? 10
    : 0;

  const estimatedElevationM = elevMatch
    ? parseInt(elevMatch[1], 10)
    : suggestedCategory === 'Long Run'
    ? 1600
    : suggestedCategory === 'Trail Run'
    ? 900
    : 0;

  const estimatedDurationMin = minMatch
    ? parseInt(minMatch[1], 10)
    : suggestedCategory === 'Strength'
    ? 45
    : suggestedCategory === 'Recovery'
    ? 25
    : Math.max(45, Math.round(estimatedDistanceKm * 7.5));

  const muscleArray = Array.from(muscles);
  const isHeavyLegStrength =
    suggestedCategory === 'Strength' &&
    intensity === 'High' &&
    muscleArray.some((m) => ['quads', 'hamstrings', 'glutes', 'calves'].includes(m));

  // Derive concise title
  let suggestedTitle = 'Bài tập bổ trợ nhập ngoài';
  if (/^https?:\/\//i.test(cleaned)) {
    const host = cleaned.replace(/^https?:\/\//i, '').split('/')[0];
    suggestedTitle = `Bài tập từ ${host} (${goal.split('(')[0].trim()})`;
  } else {
    const firstLine = cleaned.split('\n')[0].trim();
    suggestedTitle =
      firstLine.length > 52 ? `${firstLine.slice(0, 49)}...` : firstLine || suggestedTitle;
  }

  return {
    suggestedTitle,
    suggestedCategory,
    estimatedDurationMin,
    estimatedDistanceKm,
    estimatedElevationM,
    isHeavyLegStrength,
    tags: {
      goal,
      muscleGroups: muscleArray,
      intensity,
      suitablePhases,
      confidenceNote: isHeavyLegStrength
        ? 'Phát hiện bài chân nặng (Heavy Leg) — Blazzie sẽ chặn nếu bạn xếp sát trước ngày Long Run.'
        : 'Đã phân loại tự động 4 chiều dữ liệu. Bạn có thể chọn ngày đưa vào lịch ở trạng thái Đề xuất (Suggested).',
    },
  };
}
