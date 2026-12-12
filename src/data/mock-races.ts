import { Race } from '@/types';

export const MOCK_RACES: Race[] = [
  {
    id: 'vmm-100m',
    name: 'Vietnam Mountain Marathon 100M',
    shortName: 'VMM 100M Sapa',
    location: 'Sa Pa, Lào Cai',
    country: 'Việt Nam',
    raceDate: '2027-01-30', // D-50 from 2026-12-11
    distanceKm: 160.5,
    elevationGainM: 8650,
    elevationLossM: 8780,
    maxAltitudeM: 2245,
    cutoffHours: 46,
    itraPoints: 6,
    terrainSummary:
      'Đường mòn bản làng, dốc đất đỏ trơn trượt, bậc đá rêu phong và sống núi Hoàng Liên Sơn nhiều sương mù.',
    terrainBreakdown: {
      singletrackPct: 52,
      technicalRockMudPct: 26,
      fireRoadPct: 14,
      pavedPct: 8,
    },
    weather: {
      dayTempRangeC: '15°C – 24°C',
      nightTempRangeC: '6°C – 11°C',
      humidityPct: 86,
      rainProbabilityPct: 68,
      windExposure: 'High',
      summary:
        'Sương mù dày trên các đỉnh >1,800m, mưa phùn bất chợt biến đường đất thành bùn nhão. Đêm lạnh sâu ở thung lũng Bản Hồ và Nậm Cang.',
    },
    gpxFileName: 'vmm-100m-sapa-official-2026.gpx',
    gpxProfile: [
      { distanceKm: 0, elevationM: 1510, gradePct: 0, checkpoint: 'Start Sapa' },
      { distanceKm: 12, elevationM: 1920, gradePct: 6.4 },
      { distanceKm: 24, elevationM: 1260, gradePct: -5.5, checkpoint: 'CP1 Tả Phìn' },
      { distanceKm: 36, elevationM: 1980, gradePct: 7.2 },
      { distanceKm: 49, elevationM: 1120, gradePct: -6.8, checkpoint: 'CP2 Bản Khoang' },
      { distanceKm: 63, elevationM: 2140, gradePct: 8.1, checkpoint: 'Đỉnh Bạc' },
      { distanceKm: 78, elevationM: 1310, gradePct: -5.9, checkpoint: 'CP3 Tả Giàng Phình' },
      { distanceKm: 91, elevationM: 2245, gradePct: 7.8, checkpoint: 'Silver Ridge' },
      { distanceKm: 105, elevationM: 940, gradePct: -9.2, checkpoint: 'CP4 Sử Pán (KM105)' },
      { distanceKm: 118, elevationM: 1840, gradePct: 7.4 },
      { distanceKm: 131, elevationM: 1020, gradePct: -6.3, checkpoint: 'CP5 Bản Hồ' },
      { distanceKm: 143, elevationM: 2110, gradePct: 8.9, checkpoint: 'Đèo Đêm KM143' },
      { distanceKm: 152, elevationM: 1460, gradePct: -7.1, checkpoint: 'CP6 Thanh Kim' },
      { distanceKm: 160.5, elevationM: 1390, gradePct: -1.8, checkpoint: 'Finish Topas' },
    ],
    reviews: [
      {
        id: 'rev-vmm-2025',
        raceId: 'vmm-100m',
        source: 'Facebook Group Vietnam Trail Runners',
        year: 2025,
        authorNote: 'Finisher 39h14m',
        rawText:
          'Mùa 2025 mưa đêm trước giải nên đoạn từ CP2 sang Đỉnh Bạc bùn lầy ngập mắt cá, trượt như trượt băng. Đổ dốc về CP4 Sử Pán cực kỳ kỹ thuật và dốc gắt, ai không tập đùi trước lệch tâm sẽ cháy cơ ngay km 100. Đêm xuống 8-10°C gió lạnh trên sống núi. Nhiều người DNF ở CP4 Sử Pán và Đèo Đêm KM143 vì hết giờ COT và buồn ngủ.',
        parsed: {
          mudLevel: {
            rating: 'Extreme',
            summary: 'Bùn lầy dày đặc sau mưa đêm, đặc biệt đoạn CP2 – Đỉnh Bạc, cần gai đế sâu >= 5mm.',
          },
          technicality: {
            rating: 'Technical',
            summary: 'Đổ dốc dài và gắt về CP4 Sử Pán gây áp lực cực lớn lên cơ đùi trước (Quads).',
          },
          temperature: {
            rangeLabel: '8°C – 22°C',
            summary: 'Đêm trên sống núi lạnh 8–10°C kèm gió ẩm, dễ tụt thân nhiệt nếu dừng lâu ở CP.',
          },
          commonDnfPoints: [
            'CP4 Sử Pán (KM105) — cháy cơ đùi trước & quá tải đổ dốc',
            'Đèo Đêm KM143 — áp lực COT & buồn ngủ đêm thứ 2',
          ],
        },
        createdAt: '2025-10-04T09:15:00Z',
      },
      {
        id: 'rev-vmm-2024',
        raceId: 'vmm-100m',
        source: 'Blog Chạy Trail Miền Bắc',
        year: 2024,
        authorNote: 'Finisher 42h40m',
        rawText:
          'Năm 2024 trời ban ngày khá nóng ẩm khoảng 24-28°C ở thung lũng Bản Hồ nên rất dễ chuột rút nếu thiếu muối. Đường mòn nhiều đá rời và bậc ruộng bậc thang trơn. Điểm hay DNF là CP5 Bản Hồ vì nắng trưa và mệt mỏi tích tụ.',
        parsed: {
          mudLevel: {
            rating: 'High',
            summary: 'Đất ẩm trơn trên bậc ruộng bậc thang và rừng trúc.',
          },
          technicality: {
            rating: 'Technical',
            summary: 'Nhiều đoạn đá rời và bậc thềm cao không đều nhịp.',
          },
          temperature: {
            rangeLabel: '12°C – 28°C',
            summary: 'Thung lũng Bản Hồ ban ngày nóng ẩm, nguy cơ chuột rút và mất điện giải cao.',
          },
          commonDnfPoints: ['CP5 Bản Hồ — nắng trưa & chuột rút do thiếu muối'],
        },
        createdAt: '2024-09-29T11:30:00Z',
      },
    ],
    isTarget: true,
  },
  {
    id: 'utmb-100m',
    name: 'UTMB Mont-Blanc 100M',
    shortName: 'UTMB 100M',
    location: 'Chamonix, Pháp – Ý – Thụy Sĩ',
    country: 'Pháp',
    raceDate: '2027-08-27',
    distanceKm: 176.4,
    elevationGainM: 9980,
    elevationLossM: 9980,
    maxAltitudeM: 2537,
    cutoffHours: 46.5,
    itraPoints: 6,
    terrainSummary:
      'Đèo núi cao Alpine (Col du Bonhomme, Grand Col Ferret), đá granite lớn, sỏi dốc dài và gió đỉnh khắc nghiệt.',
    terrainBreakdown: {
      singletrackPct: 58,
      technicalRockMudPct: 24,
      fireRoadPct: 12,
      pavedPct: 6,
    },
    weather: {
      dayTempRangeC: '12°C – 24°C',
      nightTempRangeC: '-2°C – 6°C',
      humidityPct: 62,
      rainProbabilityPct: 48,
      windExposure: 'High',
      summary:
        'Biến động thời tiết Alpine cực nhanh: nắng ấm ở thung lũng Courmayeur nhưng có thể có mưa đá/gió âm độ trên đỉnh >2,500m.',
    },
    gpxFileName: 'utmb-176k-chamonix-2025.gpx',
    gpxProfile: [
      { distanceKm: 0, elevationM: 1035, gradePct: 0, checkpoint: 'Chamonix' },
      { distanceKm: 21, elevationM: 1160, gradePct: 1.4, checkpoint: 'Les Contamines' },
      { distanceKm: 39, elevationM: 2479, gradePct: 8.6, checkpoint: 'Col de la Croix' },
      { distanceKm: 56, elevationM: 1550, gradePct: -6.4, checkpoint: 'Les Chapieux' },
      { distanceKm: 70, elevationM: 2516, gradePct: 7.9, checkpoint: 'Col de la Seigne' },
      { distanceKm: 83, elevationM: 1226, gradePct: -9.8, checkpoint: 'Courmayeur (KM83)' },
      { distanceKm: 103, elevationM: 2537, gradePct: 7.5, checkpoint: 'Grand Col Ferret' },
      { distanceKm: 127, elevationM: 1470, gradePct: -5.1, checkpoint: 'Champex-Lac' },
      { distanceKm: 145, elevationM: 1980, gradePct: 6.8, checkpoint: 'Trient / Bovine' },
      { distanceKm: 162, elevationM: 2130, gradePct: 7.4, checkpoint: 'La Flégère' },
      { distanceKm: 176.4, elevationM: 1035, gradePct: -8.9, checkpoint: 'Chamonix Finish' },
    ],
    reviews: [
      {
        id: 'rev-utmb-2025',
        raceId: 'utmb-100m',
        source: 'Reddit r/Ultramarathon',
        year: 2025,
        authorNote: 'Finisher 41h08m',
        rawText:
          'Đường khô ráo ở nửa đầu nhưng mưa lạnh lúc leo Grand Col Ferret về đêm, nhiệt độ tụt còn 1-3°C gió rất mạnh. Đường đá kỹ thuật đoạn xuống Courmayeur phá huỷ cơ đùi trước. Nhiều runner bỏ cuộc tại Courmayeur (KM83) và Champex-Lac vì lạnh và rối loạn dạ dày.',
        parsed: {
          mudLevel: {
            rating: 'Moderate',
            summary: 'Phần lớn nền đá sỏi thoát nước tốt, chỉ lầy cục bộ khi có mưa núi.',
          },
          technicality: {
            rating: 'Technical',
            summary: 'Đá granite rời và chuỗi leo/đổ dốc liên hoàn >1,000m mỗi đèo.',
          },
          temperature: {
            rangeLabel: '1°C – 22°C',
            summary: 'Đêm trên đỉnh Grand Col Ferret xuống sát 0°C kèm gió buốt.',
          },
          commonDnfPoints: [
            'Courmayeur (KM83) — kiệt sức sau đêm đầu & chấn thương cơ đùi',
            'Champex-Lac (KM127) — rối loạn tiêu hoá & hạ thân nhiệt',
          ],
        },
        createdAt: '2025-09-05T14:00:00Z',
      },
    ],
    isTarget: false,
  },
  {
    id: 'dut-100m',
    name: 'Dalat Ultra Trail 100M',
    shortName: 'DUT 100M Đà Lạt',
    location: 'Đà Lạt, Lâm Đồng',
    country: 'Việt Nam',
    raceDate: '2027-03-19',
    distanceKm: 162.0,
    elevationGainM: 6420,
    elevationLossM: 6420,
    maxAltitudeM: 2167,
    cutoffHours: 42,
    itraPoints: 6,
    terrainSummary:
      'Đồi thông chạy tốc độ cao (runable), xen kẽ các con dốc đất đỏ Langbiang và đường mòn suối ẩm ướt.',
    terrainBreakdown: {
      singletrackPct: 45,
      technicalRockMudPct: 16,
      fireRoadPct: 31,
      pavedPct: 8,
    },
    weather: {
      dayTempRangeC: '18°C – 27°C',
      nightTempRangeC: '11°C – 15°C',
      humidityPct: 74,
      rainProbabilityPct: 32,
      windExposure: 'Moderate',
      summary:
        'Ban ngày nắng khô trên đồi thông, đêm sương lạnh dễ chịu nhưng dễ mất nước ngầm nếu không uống đều.',
    },
    gpxFileName: 'dut-100m-dalat-2025.gpx',
    gpxProfile: [
      { distanceKm: 0, elevationM: 1490, gradePct: 0, checkpoint: 'Thung lũng Tình Yêu' },
      { distanceKm: 25, elevationM: 1680, gradePct: 2.1, checkpoint: 'CP1 Đồi Thông' },
      { distanceKm: 52, elevationM: 2167, gradePct: 6.4, checkpoint: 'Đỉnh Langbiang' },
      { distanceKm: 80, elevationM: 1380, gradePct: -4.2, checkpoint: 'CP3 Suối Vàng' },
      { distanceKm: 112, elevationM: 1920, gradePct: 4.8, checkpoint: 'CP4 Bidoup' },
      { distanceKm: 140, elevationM: 1510, gradePct: -3.2, checkpoint: 'CP5 Đa Phú' },
      { distanceKm: 162, elevationM: 1490, gradePct: -0.6, checkpoint: 'Finish Đà Lạt' },
    ],
    reviews: [
      {
        id: 'rev-dut-2025',
        raceId: 'dut-100m',
        source: 'Facebook Group Chạy Trail Đà Lạt',
        year: 2025,
        authorNote: 'Finisher 34h20m',
        rawText:
          'Cung đường DUT 100M khá khô ráo, ít bùn và rất nhiều đoạn đồi thông dễ chạy (runable) nên ai ham tốc độ đầu giải sẽ sập nguồn sau km 100. Nắng trưa 26-27°C khá rát. Hay DNF ở CP4 Bidoup do tốc độ chạy quá nhanh nửa đầu và chuột rút bắp chân.',
        parsed: {
          mudLevel: {
            rating: 'Low',
            summary: 'Đường đất đỏ và thảm lá thông tương đối khô ráo, dễ giữ nhịp chạy.',
          },
          technicality: {
            rating: 'Runable',
            summary: 'Tỷ lệ đường chạy được cao (fire road + đồi thông), đòi hỏi sức bền tốc độ đều.',
          },
          temperature: {
            rangeLabel: '12°C – 27°C',
            summary: 'Nắng trưa khô rát trên đồi thông trống, đêm se lạnh 12°C.',
          },
          commonDnfPoints: ['CP4 Bidoup (KM112) — chạy quá tốc độ nửa đầu & chuột rút bắp chân'],
        },
        createdAt: '2025-04-02T08:00:00Z',
      },
    ],
    isTarget: false,
  },
];
