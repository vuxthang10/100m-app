export type NavTabId = 'dashboard' | 'training' | 'races';
export type ViewMode = 'ready' | 'loading' | 'empty' | 'error';

export interface PhaseStep {
  id: string;
  desktopLabel: string;
  mobileLabel: string;
  percent: number;
  status: 'done' | 'active' | 'upcoming';
}

export interface CumulativeWeekPoint {
  week: number;
  weekLabel: string;
  isDeload?: boolean;
  plannedKm: number;
  actualKm: number;
  plannedElevM: number;
  actualElevM: number;
}

export interface DashboardMetricsData {
  currentWeek: number;
  totalWeeks: number;
  phaseCode: 'BASE' | 'BUILD' | 'PEAK' | 'TAPER';
  phasePercent: number;
  phaseSteps: PhaseStep[];
  corosSyncLabel: string;
  corosDeviceName: string;
  corosPolicyNote: string;
  actualKm: number;
  plannedKm: number;
  deltaKmLabel: string;
  actualElevM: number;
  plannedElevM: number;
  deltaElevLabel: string;
  cumulativeWeeks: CumulativeWeekPoint[];
  volumeWarning: {
    title: string;
    body: string;
  };
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const ANATOMY_IMAGE_URL = `${BASE_PATH}/images/anatomy_lower_limb.jpg`;

export interface MockRaceItem {
  id: 'utmb' | 'vmm' | 'doi';
  shortCode: string;
  name: string;
  location: string;
  regionShort: string;
  dateLabel: string;
  daysCountdown: number;
  distanceKm: number;
  elevationGainM: number;
  cutoffLabel: string;
  highestPeakLabel: string;
  highestPeakShort: string;
  minElevM: number;
  maxElevM: number;
  badgeText: string;
  imageUrl: string;
  dotProfile: number[];
  terrain: string;
  weather: string;
  reviewSourceLabel: string;
  reviewBreakdown: {
    mud: string;
    technical: string;
    temperature: string;
    dnfPoint: string;
  };
  verdictScore: string;
  verdict: string;
}

export type MockWorkoutStatus =
  | 'completed_coros'
  | 'ai_proposed'
  | 'approved'
  | 'suggested_reduce';

export interface MockTrainingWorkout {
  id: string;
  shortDay: string;
  dayHeader: string;
  title: string;
  meta: string;
  distanceKm: number;
  elevationM: number;
  rpe?: number;
  note?: string;
  status: MockWorkoutStatus;
  statusLabel: string;
  highlightToday?: boolean;
  isNoteBody?: boolean;
}

export interface MockMuscleDetail {
  id: 'quads' | 'itb' | 'achilles';
  pinNumber: '1' | '2' | '3';
  pinPositionClass: string;
  pinTone: 'primary' | 'secondary';
  buttonLabel: string;
  title: string;
  strengthList: string[];
  recoveryList: string[];
  injuryWatchNote: string;
}

export interface MockInjuryNote {
  id: string;
  areaTitle: string;
  painLevel: number;
  durationLabel: string;
  warning: string;
}

export interface MockExternalWorkoutPreset {
  defaultText: string;
  tags: Array<{
    label: string;
    tone: 'primary' | 'secondary' | 'muted';
  }>;
}

export const DASHBOARD_MOCK: DashboardMetricsData = {
  currentWeek: 14,
  totalWeeks: 24,
  phaseCode: 'BUILD',
  phasePercent: 58,
  phaseSteps: [
    {
      id: 'Base',
      desktopLabel: 'Base (T1–8)',
      mobileLabel: 'Base',
      percent: 100,
      status: 'done',
    },
    {
      id: 'Build',
      desktopLabel: 'Build (T9–16)',
      mobileLabel: 'Build',
      percent: 75,
      status: 'active',
    },
    {
      id: 'Peak',
      desktopLabel: 'Peak (T17–21)',
      mobileLabel: 'Peak',
      percent: 0,
      status: 'upcoming',
    },
    {
      id: 'Taper',
      desktopLabel: 'Taper (T22–24)',
      mobileLabel: 'Taper',
      percent: 0,
      status: 'upcoming',
    },
  ],
  corosSyncLabel: 'Coros MCP · 14p',
  corosDeviceName: 'Coros Vertix 2S',
  corosPolicyNote: 'Coros Vertix 2S · No Strava AI',
  actualKm: 1142,
  plannedKm: 1280,
  deltaKmLabel: '-138 km',
  actualElevM: 48600,
  plannedElevM: 54000,
  deltaElevLabel: '-5,400 m D+',
  cumulativeWeeks: [
    { week: 1, weekLabel: 'T1', plannedKm: 70, actualKm: 66, plannedElevM: 2800, actualElevM: 2600 },
    { week: 2, weekLabel: 'T2', plannedKm: 150, actualKm: 142, plannedElevM: 6100, actualElevM: 5600 },
    { week: 3, weekLabel: 'T3', plannedKm: 238, actualKm: 224, plannedElevM: 9800, actualElevM: 8900 },
    { week: 4, weekLabel: 'T4↓', isDeload: true, plannedKm: 300, actualKm: 282, plannedElevM: 12400, actualElevM: 11300 },
    { week: 5, weekLabel: 'T5', plannedKm: 392, actualKm: 366, plannedElevM: 16400, actualElevM: 14900 },
    { week: 6, weekLabel: 'T6', plannedKm: 488, actualKm: 452, plannedElevM: 20600, actualElevM: 18700 },
    { week: 7, weekLabel: 'T7', plannedKm: 592, actualKm: 546, plannedElevM: 25100, actualElevM: 22800 },
    { week: 8, weekLabel: 'T8↓', isDeload: true, plannedKm: 665, actualKm: 614, plannedElevM: 28200, actualElevM: 25600 },
    { week: 9, weekLabel: 'T9', plannedKm: 768, actualKm: 704, plannedElevM: 32600, actualElevM: 29400 },
    { week: 10, weekLabel: 'T10', plannedKm: 876, actualKm: 800, plannedElevM: 37200, actualElevM: 33600 },
    { week: 11, weekLabel: 'T11', plannedKm: 990, actualKm: 902, plannedElevM: 42100, actualElevM: 38100 },
    { week: 12, weekLabel: 'T12↓', isDeload: true, plannedKm: 1072, actualKm: 976, plannedElevM: 45600, actualElevM: 41200 },
    { week: 13, weekLabel: 'T13', plannedKm: 1175, actualKm: 1060, plannedElevM: 49800, actualElevM: 44900 },
    { week: 14, weekLabel: 'T14', plannedKm: 1280, actualKm: 1142, plannedElevM: 54000, actualElevM: 48600 },
  ],
  volumeWarning: {
    title: 'Cảnh báo tăng volume +18%',
    body: 'Tuần 14 vượt ngưỡng an toàn 10%; gợi ý giảm 15% Long Run Chủ Nhật để bảo vệ gân Achilles.',
  },
};

export const RACES_MOCK: MockRaceItem[] = [
  {
    id: 'utmb',
    shortCode: 'UTMB',
    name: 'UTMB Mont-Blanc 171km',
    location: 'Chamonix, Pháp',
    regionShort: 'Chamonix',
    dateLabel: 'Tháng 8/2027',
    daysCountdown: 72,
    distanceKm: 171,
    elevationGainM: 10040,
    cutoffLabel: 'Cut-off 46h30',
    highestPeakLabel: 'Đỉnh cao nhất: Grand Col Ferret 2,537m',
    highestPeakShort: 'Đỉnh: 2,537m',
    minElevM: 1035,
    maxElevM: 2537,
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_utmb_chamonix.jpg`,
    dotProfile: [0.22, 0.34, 0.48, 0.4, 0.68, 0.82, 0.52, 0.44, 0.92, 0.86, 0.56, 0.74, 0.62, 0.88, 0.48, 0.28],
    terrain: 'Đá sỏi kỹ thuật, dốc dài liên tục, nhiều đoạn đổ dốc 1,000m+.',
    weather: 'Thung lũng 18°C · Đêm trên đèo 2°C, gió lớn và có thể mưa tuyết.',
    reviewSourceLabel: 'Nguồn: Reddit r/trailrunning · Năm 2024 (route có thể đổi)',
    reviewBreakdown: {
      mud: 'Thấp (2/5) — khô ráo',
      technical: 'Cao (4/5) — đá lởm chởm',
      temperature: 'Chênh 16°C (2–18°C)',
      dnfPoint: 'Km 101 Champex-Lac',
    },
    verdictScore: '4.5/5',
    verdict:
      'Cần tích luỹ tối thiểu 54,000m D+ trước giai đoạn Taper và tập sức bền cơ tứ đầu đùi cho các đoạn đổ dốc đêm dài 1,000m+.',
  },
  {
    id: 'vmm',
    shortCode: 'VMM',
    name: 'Vietnam Mountain Marathon 100M',
    location: 'Sapa, Lào Cai',
    regionShort: 'Sapa, Việt Nam',
    dateLabel: 'Tháng 9/2027',
    daysCountdown: 98,
    distanceKm: 160,
    elevationGainM: 8200,
    cutoffLabel: 'Cut-off 42h00',
    highestPeakLabel: 'Đỉnh cao nhất: Silver Ridge 2,245m',
    highestPeakShort: 'Đỉnh: 2,245m',
    minElevM: 760,
    maxElevM: 2245,
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_vmm_sapa.jpg`,
    dotProfile: [0.3, 0.56, 0.34, 0.72, 0.46, 0.62, 0.85, 0.54, 0.38, 0.78, 0.68, 0.42, 0.74, 0.58, 0.36, 0.24],
    terrain: 'Đất sét trơn trượt khi mưa, bậc đá rêu, ruộng bậc thang gắt.',
    weather: 'Ngày 24°C độ ẩm cao · Đêm 14°C, sương mù dày.',
    reviewSourceLabel: 'Nguồn: Facebook Vietnam Trail Runners · Năm 2025 (route có thể đổi)',
    reviewBreakdown: {
      mud: 'Rất cao (5/5) — bùn dày',
      technical: 'Cao (4/5) — đá rêu trơn',
      temperature: 'Ẩm 86% · 14–24°C',
      dnfPoint: 'Km 105 CP4 Sử Pán',
    },
    verdictScore: '4.6/5',
    verdict:
      'Đòi hỏi giày gai sâu >=5mm chống trượt bùn, gậy leo núi thuần thục và sức bền cổ chân cao cho chặng đêm thứ 2.',
  },
  {
    id: 'doi',
    shortCode: 'DOI',
    name: 'Doi Inthanon 100M',
    location: 'Chiang Mai, Thái Lan',
    regionShort: 'Chiang Mai',
    dateLabel: 'Tháng 12/2027',
    daysCountdown: 164,
    distanceKm: 168,
    elevationGainM: 9400,
    cutoffLabel: 'Cut-off 48h00',
    highestPeakLabel: 'Đỉnh cao nhất: Doi Inthanon 2,565m',
    highestPeakShort: 'Đỉnh: 2,565m',
    minElevM: 820,
    maxElevM: 2565,
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_doi_inthanon.jpg`,
    dotProfile: [0.24, 0.64, 0.48, 0.88, 0.52, 0.74, 0.94, 0.62, 0.44, 0.8, 0.56, 0.72, 0.4, 0.66, 0.38, 0.22],
    terrain: 'Rừng mây ẩm ướt, rễ cây chằng chịt, dốc dựng đứng liên hoàn.',
    weather: 'Ngày 22°C · Đêm đỉnh 8°C, ẩm 90%.',
    reviewSourceLabel: 'Nguồn: iRunFar Community · Năm 2024 (route có thể đổi)',
    reviewBreakdown: {
      mud: 'Cao (4/5) — rừng mây ẩm',
      technical: 'Rất cao (4.5/5) — rễ cây',
      temperature: '8–22°C · Ẩm 90%',
      dnfPoint: 'Km 118 Ban Mae',
    },
    verdictScore: '4.7/5',
    verdict:
      'Chuỗi dốc dựng đứng liên hoàn trong rừng nhiệt đới đòi hỏi chiến lược bù điện giải kỷ luật và luyện power-hiking gắt.',
  },
];

export const TRAINING_RULES: string[] = [
  'Phủ đủ nhóm cơ',
  'Giới hạn tăng volume ≤10%',
  'Base / Build / Peak / Taper',
  'Có tuần giảm tải',
  'Không tập chân nặng trước Long Run',
];

export const TRAINING_WEEK_META = {
  weekNumber: 14,
  phase: 'Build',
  targetKm: 90,
  targetElevM: 4000,
  nextDeloadWeek: 16,
};

export const TRAINING_WORKOUTS_MOCK: MockTrainingWorkout[] = [
  {
    id: 'mon',
    shortDay: 'T2',
    dayHeader: 'Thứ Hai · Phục hồi',
    title: 'Phục hồi & Mobility Cổ chân',
    meta: '35 phút · Giãn gân Achilles & cổ chân',
    distanceKm: 0,
    elevationM: 0,
    status: 'completed_coros',
    statusLabel: 'Xong',
  },
  {
    id: 'tue',
    shortDay: 'T3',
    dayHeader: 'Thứ Ba · Road Tempo',
    title: 'Chạy Road 12km ngưỡng LT',
    meta: '12.2 km · +120m D+ · 56 phút',
    distanceKm: 12.2,
    elevationM: 120,
    status: 'completed_coros',
    statusLabel: 'Coros',
  },
  {
    id: 'thu',
    shortDay: 'T5 · NAY',
    dayHeader: 'Hôm nay · Thứ Năm · Trail dốc',
    title: 'Chạy dốc lặp 8×400m D+',
    meta: '14.5 km · +820m D+ · Quads, Gân Achilles',
    distanceKm: 14.5,
    elevationM: 820,
    status: 'ai_proposed',
    statusLabel: 'AI đề xuất',
    highlightToday: true,
  },
  {
    id: 'fri',
    shortDay: 'T6',
    dayHeader: 'Thứ Sáu · Tập bổ trợ',
    title: 'Core & Thân trên (Tránh chân nặng)',
    meta: 'Bảo toàn cơ chân 48h trước Long Run Chủ Nhật · 40 phút',
    distanceKm: 0,
    elevationM: 0,
    status: 'approved',
    statusLabel: 'Đã duyệt',
    isNoteBody: true,
  },
  {
    id: 'sun',
    shortDay: 'CN',
    dayHeader: 'Chủ Nhật · Trail Long Run',
    title: 'Back-to-Back Long Run địa hình đá',
    meta: '34 km · +1,850m D+ · 70g carb/h',
    distanceKm: 34,
    elevationM: 1850,
    status: 'suggested_reduce',
    statusLabel: 'Giảm 15%',
  },
];

export const ANATOMY_MUSCLES_MOCK: MockMuscleDetail[] = [
  {
    id: 'quads',
    pinNumber: '1',
    pinPositionClass: 'top-[32%] left-[36%]',
    pinTone: 'primary',
    buttonLabel: 'Cơ tứ đầu đùi (Quads)',
    title: 'Cơ tứ đầu đùi (Quads)',
    strengthList: [
      'Eccentric Step-down 3×12 mỗi chân (kiểm soát hạ gối 3 giây)',
      'Bulgarian Split Squat 3×10 chịu tải đổ dốc dài',
      'Wall Sit giữ tĩnh 3×60 giây tăng sức bền cơ đùi',
    ],
    recoveryList: [
      'Giãn cơ đùi trước tư thế quỳ 90s/bên sau bài dốc',
      'Lăn bọt (Foam Roll) mặt trước đùi chậm 2 phút',
    ],
    injuryWatchNote: 'Ghi nhận mỏi hoặc căng tức quanh xương bánh chè sau đoạn đổ dốc >800m.',
  },
  {
    id: 'itb',
    pinNumber: '2',
    pinPositionClass: 'top-[34%] left-[56%]',
    pinTone: 'primary',
    buttonLabel: 'Dải chậu chày (ITB)',
    title: 'Dải chậu chày (ITB) & Hông ngoài',
    strengthList: [
      'Clamshell với dây kháng lực 3×15 mỗi bên',
      'Side-lying Hip Abduction 3×12 giữ hông thẳng',
      'Single-leg Glute Bridge 3×12 ổn định khung chậu',
    ],
    recoveryList: [
      'Lăn mông nhỡ (Glute Medius) và cơ TFL, tránh lăn trực tiếp lên dải ITB',
      'Giãn cơ hình lê (Pigeon Pose nhẹ) 60s/bên',
    ],
    injuryWatchNote: 'Theo dõi cảm giác nhói mặt ngoài gối khi chạy xuống dốc liên tục.',
  },
  {
    id: 'achilles',
    pinNumber: '3',
    pinPositionClass: 'bottom-[15%] right-[35%]',
    pinTone: 'secondary',
    buttonLabel: 'Gân Achilles',
    title: 'Gân Achilles & Bắp chân',
    strengthList: [
      'Alfredson Eccentric Heel Drops 3×15 chậm trên bậc',
      'Soleus Seated Calf Raise 3×12 đầu gối gập 90°',
    ],
    recoveryList: [
      'Giãn bắp chân nhẹ trên tường 60s/bên, không nhún mạnh',
      'Chườm ấm nhẹ trước buổi tập nếu cứng gân buổi sáng',
    ],
    injuryWatchNote: 'Đang theo dõi mức đau 3/10 bên trái — ưu tiên giảm 15% dốc Chủ Nhật.',
  },
];

export const INJURIES_MOCK: MockInjuryNote[] = [
  {
    id: 'inj-achilles',
    areaTitle: 'Gân Achilles trái',
    painLevel: 3,
    durationLabel: '4 ngày gần đây',
    warning:
      'Dấu hiệu cần đi khám (Red flags): đau >5/10, sưng nóng buổi sáng hoặc không chịu lực được. Hệ thống đã gợi ý giảm tải dốc — Blazzie không tự chẩn đoán y khoa.',
  },
];

export const EXTERNAL_WORKOUT_PRESET: MockExternalWorkoutPreset = {
  defaultText:
    'Single-leg eccentric heel drops 3×15 mỗi chân + Wall sit 3×60s cho người chạy 100M',
  tags: [
    { label: 'Mục tiêu: Đổ dốc bền', tone: 'primary' },
    { label: 'Nhóm cơ: Bắp chân, Quads', tone: 'secondary' },
    { label: 'Độ nặng: Trung bình', tone: 'muted' },
    { label: 'Giai đoạn: Build', tone: 'muted' },
  ],
};
