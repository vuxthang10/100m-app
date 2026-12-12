import { PhaseStep } from '@/components/ui';

export type NavTabId = 'dashboard' | 'training' | 'races';
export type ViewMode = 'ready' | 'loading' | 'empty';

export interface CumulativeChartSeries {
  weekLabel: string;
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
  cumulativeSeries: CumulativeChartSeries[];
  volumeWarning: {
    titleDesktop: string;
    titleMobile: string;
    bodyDesktop: string;
    bodyMobile: string;
  };
  todayWorkout: {
    workoutId: string;
    dayLabel: string;
    categoryTag: string;
    title: string;
    distanceKm: number;
    elevationM: number;
    zoneLabel: string;
    extraNote: string;
    statusNote: string;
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
  badgeText: string;
  imageUrl: string;
  terrainDesktop: string;
  terrainMobile: string;
  weatherDesktop: string;
  weatherMobile: string;
  elevationPath: string;
  elevationAreaPath: string;
  elevationMobilePath: string;
  elevationMobileAreaPath: string;
  coverAccent: {
    skyStart: string;
    skyEnd: string;
    ridgeFar: string;
    ridgeMid: string;
    ridgeNear: string;
    badge: string;
  };
  reviewSourceLabel: string;
  reviewBreakdown: {
    mud: { valueDesktop: string; valueMobile: string };
    technical: { valueDesktop: string; valueMobile: string };
    temperature: { valueDesktop: string; valueMobile: string };
    dnfPoint: { valueDesktop: string; valueMobile: string };
  };
  verdictScore: string;
  verdictDesktop: string;
  verdictMobile: string;
}

export type MockWorkoutStatus =
  | 'completed_coros'
  | 'ai_proposed'
  | 'approved'
  | 'suggested_reduce';

export interface MockTrainingWorkout {
  id: string;
  dayHeaderDesktop: string;
  dayHeaderMobile: string;
  titleDesktop: string;
  titleMobile: string;
  metaDesktop: string;
  metaMobile: string;
  distanceKm: number;
  elevationM: number;
  status: MockWorkoutStatus;
  statusLabel: string;
  highlightToday?: boolean;
  isNoteBody?: boolean;
}

export interface MockMuscleDetail {
  id: 'quads' | 'achilles' | 'itb';
  pinNumber: '1' | '2' | '3';
  pinPositionClass: string;
  pinTone: 'primary' | 'secondary';
  buttonLabelDesktop: string;
  buttonLabelMobile: string;
  titleDesktop: string;
  titleMobile: string;
  bodyDesktop: string;
  bodyMobile: string;
}

export interface MockInjuryNote {
  id: string;
  areaTitle: string;
  painDesktop: string;
  painMobile: string;
  warningDesktop: string;
  warningMobile: string;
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
      desktopLabel: '1. Base (T1–8) · Xong',
      mobileLabel: 'Base',
      status: 'done',
    },
    {
      id: 'Build',
      desktopLabel: '2. Build (T9–16) · Đang chạy',
      mobileLabel: 'Build',
      status: 'active',
    },
    {
      id: 'Peak',
      desktopLabel: '3. Peak (T17–21)',
      mobileLabel: 'Peak',
      status: 'upcoming',
    },
    {
      id: 'Taper',
      desktopLabel: '4. Taper (T22–24)',
      mobileLabel: 'Taper',
      status: 'upcoming',
    },
  ],
  corosSyncLabel: 'Coros MCP · 14p',
  corosDeviceName: 'Coros Vertix 2S',
  corosPolicyNote:
    'Đồng bộ từ Coros Vertix 2S qua Coros MCP. Không dùng Strava API để đảm bảo tuân thủ dữ liệu AI.',
  actualKm: 1142,
  plannedKm: 1280,
  deltaKmLabel: '-138 km',
  actualElevM: 48600,
  plannedElevM: 54000,
  deltaElevLabel: '-5,400 m',
  cumulativeSeries: [
    { weekLabel: 'T1', plannedKm: 140, actualKm: 132, plannedElevM: 5200, actualElevM: 4800 },
    { weekLabel: 'T3', plannedKm: 310, actualKm: 286, plannedElevM: 12800, actualElevM: 11500 },
    { weekLabel: 'T5', plannedKm: 510, actualKm: 468, plannedElevM: 21400, actualElevM: 19200 },
    { weekLabel: 'T8', plannedKm: 740, actualKm: 665, plannedElevM: 31200, actualElevM: 28100 },
    { weekLabel: 'T10', plannedKm: 930, actualKm: 832, plannedElevM: 39800, actualElevM: 35600 },
    { weekLabel: 'T12', plannedKm: 1110, actualKm: 992, plannedElevM: 47200, actualElevM: 42400 },
    { weekLabel: 'T14', plannedKm: 1280, actualKm: 1142, plannedElevM: 54000, actualElevM: 48600 },
  ],
  volumeWarning: {
    titleDesktop: 'Cảnh báo tăng volume +18%',
    titleMobile: 'Cảnh báo tăng volume quá nhanh (+18%)',
    bodyDesktop:
      'Khối lượng tuần 14 tăng nhanh hơn ngưỡng an toàn 10%. Để tránh quá tải gân Achilles, hệ thống gợi ý giảm 15% quãng đường Long Run Chủ Nhật.',
    bodyMobile:
      'Khối lượng tuần này tăng vượt ngưỡng an toàn 10% so với tuần trước. AI đề xuất cắt giảm 15% quãng đường bài Long Run Chủ Nhật.',
  },
  todayWorkout: {
    workoutId: 'thu',
    dayLabel: 'Buổi tập hôm nay · Thứ Năm',
    categoryTag: 'Trail dốc',
    title: 'Chạy dốc lặp 8x400m D+',
    distanceKm: 14.5,
    elevationM: 820,
    zoneLabel: 'Zone 3–4',
    extraNote: 'Dùng gậy leo dốc',
    statusNote: 'Đề xuất bởi AI · Chờ duyệt',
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
    highestPeakLabel: 'Đỉnh cao nhất: 2,537m (Grand Col Ferret)',
    highestPeakShort: 'Đỉnh cao nhất: 2,537m',
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_utmb_chamonix.jpg`,
    terrainDesktop: 'Đá sỏi kỹ thuật, dốc dài liên tục, nhiều đoạn đổ dốc 1,000m+.',
    terrainMobile: 'Đá sỏi kỹ thuật, dốc dài liên tục',
    weatherDesktop: 'Thung lũng 18°C · Đêm trên đèo 2°C, gió lớn và có thể mưa tuyết.',
    weatherMobile: 'Ngày 18°C · Đêm đèo 2°C, gió lớn',
    elevationPath:
      'M 0 95 L 65 60 L 120 75 L 195 25 L 270 68 L 365 16 L 455 62 L 530 30 L 600 92',
    elevationAreaPath:
      'M 0 95 L 65 60 L 120 75 L 195 25 L 270 68 L 365 16 L 455 62 L 530 30 L 600 92 L 600 100 L 0 100 Z',
    elevationMobilePath:
      'M 0 70 L 35 45 L 65 55 L 105 20 L 145 50 L 195 14 L 245 48 L 285 24 L 320 68',
    elevationMobileAreaPath:
      'M 0 70 L 35 45 L 65 55 L 105 20 L 145 50 L 195 14 L 245 48 L 285 24 L 320 68 L 320 75 L 0 75 Z',
    coverAccent: {
      skyStart: '#012D1D',
      skyEnd: '#1B4332',
      ridgeFar: '#3B6A55',
      ridgeMid: '#1B4332',
      ridgeNear: '#0D261C',
      badge: 'CHAMONIX ALPINE · 2,537M',
    },
    reviewSourceLabel: 'Nguồn: Reddit r/trailrunning · Năm 2024 (route có thể đổi)',
    reviewBreakdown: {
      mud: { valueDesktop: 'Thấp (2/5)', valueMobile: 'Thấp (2/5) — khô ráo' },
      technical: { valueDesktop: 'Cao (4/5)', valueMobile: 'Cao (4/5) — đá lởm chởm' },
      temperature: { valueDesktop: 'Chênh 16°C', valueMobile: 'Chênh lệch ngày/đêm 16°C' },
      dnfPoint: { valueDesktop: 'Km 101 Champex', valueMobile: 'Km 101 Champex-Lac (lạnh đêm)' },
    },
    verdictScore: '4.5/5',
    verdictDesktop:
      'Cần tích luỹ tối thiểu 54,000m D+ trước giai đoạn Taper và tập sức bền cơ tứ đầu đùi cho các đoạn đổ dốc đêm.',
    verdictMobile:
      'Yêu cầu sức bền cơ tứ đầu đùi cực tốt cho các đoạn đổ dốc 1,000m+ liên tục và khả năng giữ nhiệt ban đêm.',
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
    highestPeakLabel: 'Đỉnh cao nhất: 2,245m (Silver Ridge)',
    highestPeakShort: 'Đỉnh cao nhất: 2,245m',
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_vmm_sapa.jpg`,
    terrainDesktop: 'Đất sét trơn trượt khi mưa, bậc đá rêu, ruộng bậc thang gắt.',
    terrainMobile: 'Đất sét trơn trượt, bậc đá rêu, ruộng bậc thang',
    weatherDesktop: 'Ngày 24°C độ ẩm cao · Đêm 14°C, sương mù dày.',
    weatherMobile: 'Ngày 24°C ẩm · Đêm 14°C, sương mù',
    elevationPath:
      'M 0 88 L 75 50 L 145 76 L 235 28 L 315 62 L 405 22 L 485 72 L 545 38 L 600 80',
    elevationAreaPath:
      'M 0 88 L 75 50 L 145 76 L 235 28 L 315 62 L 405 22 L 485 72 L 545 38 L 600 80 L 600 100 L 0 100 Z',
    elevationMobilePath:
      'M 0 66 L 42 40 L 82 58 L 130 22 L 175 48 L 222 18 L 265 56 L 295 32 L 320 62',
    elevationMobileAreaPath:
      'M 0 66 L 42 40 L 82 58 L 130 22 L 175 48 L 222 18 L 265 56 L 295 32 L 320 62 L 320 75 L 0 75 Z',
    coverAccent: {
      skyStart: '#143829',
      skyEnd: '#2B5B45',
      ridgeFar: '#4D7C65',
      ridgeMid: '#244F3B',
      ridgeNear: '#012D1D',
      badge: 'HOÀNG LIÊN SƠN · SAPA',
    },
    reviewSourceLabel: 'Nguồn: Facebook Vietnam Trail Runners · Năm 2025 (route có thể đổi)',
    reviewBreakdown: {
      mud: { valueDesktop: 'Rất cao (5/5)', valueMobile: 'Rất cao (5/5) — bùn lầy dày' },
      technical: { valueDesktop: 'Cao (4/5)', valueMobile: 'Cao (4/5) — bậc đá rêu trơn' },
      temperature: { valueDesktop: 'Ẩm 86% · 14–24°C', valueMobile: 'Ngày 24°C ẩm · Đêm 14°C' },
      dnfPoint: { valueDesktop: 'Km 105 Sử Pán', valueMobile: 'CP4 Sử Pán (cháy đùi & COT)' },
    },
    verdictScore: '4.6/5',
    verdictDesktop:
      'Đòi hỏi giày gai sâu >=5mm chống trượt bùn, gậy leo núi thuần thục và sức bền cổ chân cao cho chặng đêm thứ 2.',
    verdictMobile:
      'Cần giày gai sâu chống bùn lầy, gậy leo núi ổn định và sức bền cổ chân cho bậc đá rêu trơn.',
  },
  {
    id: 'doi',
    shortCode: 'DOI',
    name: 'Doi Inthanon 100M',
    location: 'Chiang Mai, Thái Lan',
    regionShort: 'Chiang Mai, Thái Lan',
    dateLabel: 'Tháng 12/2027',
    daysCountdown: 164,
    distanceKm: 168,
    elevationGainM: 9400,
    cutoffLabel: 'Cut-off 48h00',
    highestPeakLabel: 'Đỉnh cao nhất: 2,565m (Doi Inthanon)',
    highestPeakShort: 'Đỉnh cao nhất: 2,565m',
    badgeText: '100M',
    imageUrl: `${BASE_PATH}/images/race_doi_inthanon.jpg`,
    terrainDesktop: 'Rừng mây ẩm ướt, rễ cây chằng chịt, dốc dựng đứng liên hoàn.',
    terrainMobile: 'Rừng mây ẩm, rễ cây, dốc dựng đứng',
    weatherDesktop: 'Ngày 22°C · Đêm đỉnh 8°C, ẩm 90%.',
    weatherMobile: 'Ngày 22°C · Đêm đỉnh 8°C, ẩm 90%',
    elevationPath:
      'M 0 92 L 80 42 L 155 68 L 245 18 L 330 60 L 420 26 L 500 70 L 555 44 L 600 86',
    elevationAreaPath:
      'M 0 92 L 80 42 L 155 68 L 245 18 L 330 60 L 420 26 L 500 70 L 555 44 L 600 86 L 600 100 L 0 100 Z',
    elevationMobilePath:
      'M 0 68 L 44 34 L 84 52 L 135 16 L 180 48 L 228 22 L 270 54 L 298 34 L 320 65',
    elevationMobileAreaPath:
      'M 0 68 L 44 34 L 84 52 L 135 16 L 180 48 L 228 22 L 270 54 L 298 34 L 320 65 L 320 75 L 0 75 Z',
    coverAccent: {
      skyStart: '#0A2E23',
      skyEnd: '#234C3E',
      ridgeFar: '#496E60',
      ridgeMid: '#1C3F33',
      ridgeNear: '#012D1D',
      badge: 'BY UTMB · CHIANG MAI',
    },
    reviewSourceLabel: 'Nguồn: iRunFar Community · Năm 2024 (route có thể đổi)',
    reviewBreakdown: {
      mud: { valueDesktop: 'Cao (4/5)', valueMobile: 'Cao (4/5) — rừng mây ẩm' },
      technical: { valueDesktop: 'Rất cao (4.5/5)', valueMobile: 'Rất cao — rễ cây & dốc đứng' },
      temperature: { valueDesktop: '8–22°C · Ẩm 90%', valueMobile: 'Ngày 22°C · Đêm đỉnh 8°C' },
      dnfPoint: { valueDesktop: 'Km 118 Ban Mae', valueMobile: 'Km 118 Ban Mae (hết nước & dốc)' },
    },
    verdictScore: '4.7/5',
    verdictDesktop:
      'Chuỗi dốc dựng đứng liên hoàn trong rừng nhiệt đới đòi hỏi chiến lược bù điện giải kỷ luật và luyện power-hiking gắt.',
    verdictMobile:
      'Dốc đứng liên hoàn và độ ẩm 90% đòi hỏi bù điện giải chuẩn và lực đẩy gậy mạnh.',
  },
];

export const TRAINING_RULES_DESKTOP: string[] = [
  'Phủ đủ nhóm cơ',
  'Giới hạn tăng volume ≤10%',
  'Base / Build / Peak / Taper',
  'Có tuần giảm tải',
  'Không tập chân nặng trước Long Run',
];

export const TRAINING_RULES_MOBILE: string[] = [
  'Không tập chân nặng trước Long Run',
  'Đủ nhóm cơ',
  'Tăng volume ≤10%',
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
    id: 'tue',
    dayHeaderDesktop: 'Thứ Ba · Road Tempo',
    dayHeaderMobile: 'Thứ Ba · Road Tempo',
    titleDesktop: 'Chạy Road 12km ngưỡng LT',
    titleMobile: 'Chạy Road 12km ngưỡng LT',
    metaDesktop: '12.2 km · +120m D+ · 56 phút',
    metaMobile: '12.2 km · +120m D+ · 56 phút',
    distanceKm: 12.2,
    elevationM: 120,
    status: 'completed_coros',
    statusLabel: 'Đã xong · Coros',
  },
  {
    id: 'thu',
    dayHeaderDesktop: 'Hôm nay · Thứ Năm · Trail dốc',
    dayHeaderMobile: 'Hôm nay · Thứ Năm · Trail dốc',
    titleDesktop: 'Chạy dốc lặp 8x400m D+',
    titleMobile: 'Chạy dốc lặp 8x400m D+',
    metaDesktop: '14.5 km · +820m D+ · Nhóm cơ: Tứ đầu đùi, Gân Achilles',
    metaMobile: '14.5 km · +820m D+ · Tứ đầu đùi, Gân Achilles',
    distanceKm: 14.5,
    elevationM: 820,
    status: 'ai_proposed',
    statusLabel: 'AI đề xuất',
    highlightToday: true,
  },
  {
    id: 'fri',
    dayHeaderDesktop: 'Thứ Sáu · Tập bổ trợ',
    dayHeaderMobile: 'Thứ Sáu · Tập bổ trợ',
    titleDesktop: 'Core & Thân trên (Không tập chân nặng)',
    titleMobile: 'Core & Thân trên (Tránh chân nặng)',
    metaDesktop: 'Luật xếp lịch bảo toàn cơ chân 48h trước bài Long Run Chủ Nhật.',
    metaMobile: 'Bảo toàn chân trước bài Long Run Chủ Nhật. Thời lượng: 40 phút.',
    distanceKm: 0,
    elevationM: 0,
    status: 'approved',
    statusLabel: 'Đã duyệt',
    isNoteBody: true,
  },
  {
    id: 'sun',
    dayHeaderDesktop: 'Chủ Nhật · Trail Long Run',
    dayHeaderMobile: 'Chủ Nhật · Trail Long Run',
    titleDesktop: 'Back-to-Back Long Run địa hình đá',
    titleMobile: 'Back-to-Back Long Run địa hình đá',
    metaDesktop: '34 km · +1,850m D+ · Test dinh dưỡng 70g carb/h',
    metaMobile: '34 km · +1,850m D+ · Test dinh dưỡng 70g carb/h',
    distanceKm: 34,
    elevationM: 1850,
    status: 'suggested_reduce',
    statusLabel: 'Gợi ý giảm 15%',
  },
];

export const ANATOMY_MUSCLES_MOCK: MockMuscleDetail[] = [
  {
    id: 'quads',
    pinNumber: '1',
    pinPositionClass: 'top-[32%] left-[36%]',
    pinTone: 'primary',
    buttonLabelDesktop: 'Cơ tứ đầu đùi (Quads)',
    buttonLabelMobile: 'Cơ tứ đầu đùi (Quads)',
    titleDesktop: 'Cơ tứ đầu đùi (Quads)',
    titleMobile: 'Cơ tứ đầu đùi (Chịu tải đổ dốc)',
    bodyDesktop:
      'Bổ trợ: Eccentric Step-down 3x12 · Giãn cơ: Đùi trước 90s/bên sau bài dốc.',
    bodyMobile:
      '• Eccentric Step-down 3x12 · • Bulgarian Split Squat · • Giãn cơ đùi trước 90s/bên sau bài dốc.',
  },
  {
    id: 'itb',
    pinNumber: '2',
    pinPositionClass: 'top-[33%] right-[28%]',
    pinTone: 'primary',
    buttonLabelDesktop: 'Dải chậu chày (ITB)',
    buttonLabelMobile: 'Dải chậu chày (ITB)',
    titleDesktop: 'Dải chậu chày (ITB)',
    titleMobile: 'Dải chậu chày (ITB) & Hông ngoài',
    bodyDesktop:
      'Bổ trợ: Clamshell dây kháng lực · Giãn cơ: Lăn mông nhỡ (Glute Medius).',
    bodyMobile:
      '• Clamshell với dây kháng lực · • Side-lying Leg Lift · • Lăn mông nhỡ (Glute Medius), tránh lăn trực tiếp lên dải ITB.',
  },
  {
    id: 'achilles',
    pinNumber: '3',
    pinPositionClass: 'bottom-[15%] right-[35%]',
    pinTone: 'secondary',
    buttonLabelDesktop: 'Gân Achilles',
    buttonLabelMobile: 'Gân Achilles & Bắp chân',
    titleDesktop: 'Gân Achilles & Bắp chân',
    titleMobile: 'Gân Achilles & Bắp chân',
    bodyDesktop:
      'Bổ trợ: Alfredson Heel Drops 3x15 · Giãn cơ: Bắp chân nhẹ 60s, tránh nhún mạnh.',
    bodyMobile:
      '• Alfredson Heel Drops 3x15 · • Soleus Seated Raise · • Giãn bắp chân nhẹ không nhún mạnh.',
  },
];

export const INJURIES_MOCK: MockInjuryNote[] = [
  {
    id: 'inj-achilles',
    areaTitle: 'Gân Achilles trái',
    painDesktop: 'Gân Achilles trái · Đau 3/10',
    painMobile: 'Gân Achilles trái · Đau nhẹ 3/10',
    warningDesktop:
      'Dấu hiệu cần đi khám: Đau >5/10, sưng nóng buổi sáng. Hệ thống đã giảm tải dốc, không tự chẩn đoán y khoa.',
    warningMobile:
      'Cảnh báo: Nếu đau tăng lên >5/10 hoặc sưng nóng vào buổi sáng, hãy dừng chạy dốc và đi khám bác sĩ thể thao. App không tự chẩn đoán y khoa.',
  },
];

export const EXTERNAL_WORKOUT_PRESET: MockExternalWorkoutPreset = {
  defaultText:
    'Single-leg eccentric heel drops 3x15 mỗi chân + Wall sit 3x60s cho người chạy 100M',
  tags: [
    { label: 'Mục tiêu: Đổ dốc bền', tone: 'primary' },
    { label: 'Nhóm cơ: Bắp chân, Quads', tone: 'secondary' },
    { label: 'Độ nặng: Trung bình', tone: 'muted' },
    { label: 'Giai đoạn: Build', tone: 'muted' },
  ],
};
