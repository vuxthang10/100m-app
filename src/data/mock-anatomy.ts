import { AnatomyZone, InjuryLog, RedFlagDefinition } from '@/types';

export const RED_FLAG_DEFINITIONS: RedFlagDefinition[] = [
  {
    code: 'SHARP_ACUTE_PAIN',
    label: 'Đau nhói đột ngột / đau xé',
    detail: 'Cảm giác đau sắc như dao đâm xuất hiện đột ngột khi chạy hoặc tiếp đất.',
  },
  {
    code: 'VISIBLE_SWELLING_OR_HEAT',
    label: 'Sưng to, nóng đỏ hoặc bầm tím',
    detail: 'Vùng khớp/cơ sưng rõ rệt so với bên còn lại hoặc nóng bất thường.',
  },
  {
    code: 'UNABLE_TO_BEAR_WEIGHT',
    label: 'Không thể trụ chân / đi khập khiễng',
    detail: 'Đau khiến bạn không thể đi bộ bình thường hoặc dồn trọng lượng lên chân.',
  },
  {
    code: 'NUMBNESS_OR_TINGLING',
    label: 'Tê bì, châm chích lan dọc chân',
    detail: 'Dấu hiệu chèn ép thần kinh cần được bác sĩ đánh giá trực tiếp.',
  },
  {
    code: 'REST_OR_NIGHT_PAIN',
    label: 'Đau âm ỉ cả khi nghỉ hoặc đau về đêm',
    detail: 'Cơn đau không thuyên giảm khi ngừng chạy, làm tỉnh giấc ban đêm.',
  },
  {
    code: 'JOINT_INSTABILITY',
    label: 'Khớp lỏng, cảm giác sụm hoặc kẹt khớp',
    detail: 'Đầu gối hoặc cổ chân có cảm giác trượt, mất vững khi xoay chuyển.',
  },
];

export const ANATOMY_ZONES: AnatomyZone[] = [
  {
    id: 'quads',
    nameVi: 'Đùi trước (Quads)',
    nameEn: 'Quadriceps',
    view: 'front',
    trailRole:
      'Bộ giảm xóc chính trong các đoạn đổ dốc dài ở giải 100M. Chịu tải lệch tâm (eccentric) cực lớn — yếu cơ đùi trước là nguyên nhân #1 gây "cháy chân" sau km 80.',
    strengthExercises: [
      {
        id: 'ex-quad-1',
        name: 'Eccentric Step-Down (Hạ chậm 4 giây)',
        setsReps: '3 hiệp x 12 lần/chân',
        trailBenefit: 'Tăng sức chịu tải lệch tâm trực tiếp cho đổ dốc kỹ thuật.',
        equipment: 'Bục cao 20–30cm',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
      {
        id: 'ex-quad-2',
        name: 'Bulgarian Split Squat tạ đơn',
        setsReps: '4 hiệp x 8 lần/chân',
        trailBenefit: 'Xây dựng sức mạnh từng chân độc lập cho leo & đổ dốc.',
        equipment: 'Tạ đơn + ghế',
        intensity: 'High',
        isHeavyLeg: true,
      },
      {
        id: 'ex-quad-3',
        name: 'Wall Sit Isometric 1 chân luân phiên',
        setsReps: '3 hiệp x 45–60 giây',
        trailBenefit: 'Tăng sức bền tĩnh giúp giữ tư thế ổn định cuối giải 100M.',
        equipment: 'Không cần dụng cụ',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-quad-1',
        name: 'Couch Stretch (Giãn đùi trước & gập hông)',
        duration: '2 phút / mỗi bên',
        timing: 'Sau chạy trail',
        instruction: 'Quỳ một gối sát tường, siết nhẹ mông để mở mặt trước đùi mà không võng lưng.',
      },
      {
        id: 'rec-quad-2',
        name: 'Foam Roll đùi trước chậm theo 3 dải cơ',
        duration: '90 giây / mỗi bên',
        timing: 'Ngày phục hồi',
        instruction: 'Lăn chậm từ hông tới trên xương bánh chè, dừng 20s tại điểm căng.',
      },
    ],
  },
  {
    id: 'knees',
    nameVi: 'Gối & Dải chậu chày',
    nameEn: 'Knees & IT Band',
    view: 'front',
    trailRole:
      'Khớp chịu lực nén gấp 4–6 lần trọng lượng cơ thể khi chạy đổ dốc gắt. Cần ổn định từ hông và sức mạnh gân bánh chè.',
    strengthExercises: [
      {
        id: 'ex-knee-1',
        name: 'Spanish Squat Isometric',
        setsReps: '4 hiệp x 45 giây',
        trailBenefit: 'Tăng độ bền gân bánh chè và giảm áp lực khớp gối khi xuống dốc.',
        equipment: 'Dây kháng lực bản lớn',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
      {
        id: 'ex-knee-2',
        name: 'Terminal Knee Extension (TKE)',
        setsReps: '3 hiệp x 15 lần/chân',
        trailBenefit: 'Kích hoạt cơ VMO ổn định xương bánh chè trên đường mòn gồ ghề.',
        equipment: 'Mini band / dây kháng lực',
        intensity: 'Low',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-knee-1',
        name: 'Giãn cơ căng cân đùi (TFL) & mông ngoài',
        duration: '90 giây / mỗi bên',
        timing: 'Sau chạy trail',
        instruction: 'Thả lỏng phần cơ TFL phía trên hông ngoài thay vì lăn trực tiếp quá mạnh lên dải IT.',
      },
      {
        id: 'rec-knee-2',
        name: 'Gập duỗi gối nhẹ không tải (Heel Slides)',
        duration: '2 hiệp x 15 lần',
        timing: 'Trước khi ngủ',
        instruction: 'Trượt gót nhẹ nhàng trên sàn giúp bôi trơn dịch khớp sau Long Run.',
      },
    ],
  },
  {
    id: 'hips',
    nameVi: 'Hông & Cơ gập hông',
    nameEn: 'Hips & Hip Flexors',
    view: 'front',
    trailRole:
      'Giữ khung chậu cân bằng khi bước qua đá/rễ cây và nâng đùi liên tục trong hàng chục giờ leo núi.',
    strengthExercises: [
      {
        id: 'ex-hip-1',
        name: 'Banded Lateral Monster Walk',
        setsReps: '3 hiệp x 15 bước/chiều',
        trailBenefit: 'Tăng sức mạnh cơ mông nhỡ chống sụp hông và bảo vệ gối.',
        equipment: 'Mini band',
        intensity: 'Low',
        isHeavyLeg: false,
      },
      {
        id: 'ex-hip-2',
        name: 'Standing Psoas March có dây kháng lực',
        setsReps: '3 hiệp x 12 lần/chân',
        trailBenefit: 'Tăng sức bền nâng gối cho các con dốc bậc cao >15%.',
        equipment: 'Mini band quanh mũi chân',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-hip-1',
        name: 'Tư thế 90/90 Hip Switches',
        duration: '2 phút luân phiên chậm',
        timing: 'Ngày phục hồi',
        instruction: 'Xoay trong & xoay ngoài khớp hông mượt mà, giữ thân người thẳng.',
      },
      {
        id: 'rec-hip-2',
        name: 'Half-Kneeling Hip Flexor Stretch',
        duration: '60 giây / mỗi bên',
        timing: 'Sau chạy trail',
        instruction: 'Cuộn xương chậu về sau (posterior pelvic tilt) rồi đẩy nhẹ hông tới trước.',
      },
    ],
  },
  {
    id: 'core',
    nameVi: 'Core & Lưng dưới',
    nameEn: 'Core & Lower Back',
    view: 'both',
    trailRole:
      'Truyền lực giữa thân trên (đẩy gậy leo núi + mang vest nước 3–4kg) và thân dưới suốt 30–46 giờ thi đấu.',
    strengthExercises: [
      {
        id: 'ex-core-1',
        name: 'Dead Bug chậm có kiểm soát',
        setsReps: '3 hiệp x 12 lần/bên',
        trailBenefit: 'Ổn định cột sống thắt lưng khi mang vest nặng leo dốc dài.',
        equipment: 'Thảm tập',
        intensity: 'Low',
        isHeavyLeg: false,
      },
      {
        id: 'ex-core-2',
        name: 'Pallof Press chống xoay thân',
        setsReps: '3 hiệp x 12 lần/bên',
        trailBenefit: 'Giữ thân thẳng khi tiếp đất lệch trên địa hình đá và bùn trơn.',
        equipment: 'Dây kháng lực',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
      {
        id: 'ex-core-3',
        name: 'Side Plank kết hợp nâng chân',
        setsReps: '3 hiệp x 35 giây/bên',
        trailBenefit: 'Tăng độ vững chuỗi bên (lateral chain) cho đường mòn hẹp.',
        equipment: 'Thảm tập',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-core-1',
        name: 'Child’s Pose nghiêng lườn + Cat-Cow',
        duration: '2 phút',
        timing: 'Sau chạy trail',
        instruction: 'Giải phóng áp lực thắt lưng sau nhiều giờ đeo vest và leo dốc.',
      },
      {
        id: 'rec-core-2',
        name: 'Supine Spinal Twist nhẹ',
        duration: '60 giây / mỗi bên',
        timing: 'Trước khi ngủ',
        instruction: 'Thả lỏng cơ dựng sống lưng và hông ngoài bằng nhịp thở bụng sâu.',
      },
    ],
  },
  {
    id: 'glutes',
    nameVi: 'Cơ mông (Glutes)',
    nameEn: 'Gluteus Maximus & Medius',
    view: 'back',
    trailRole:
      'Động cơ chính đẩy cơ thể lên dốc cao và giữ gối thẳng hàng. Mông khoẻ giúp giảm hẳn áp lực lên gân kheo và thắt lưng.',
    strengthExercises: [
      {
        id: 'ex-glute-1',
        name: 'Weighted Step-Up lên bục cao',
        setsReps: '4 hiệp x 10 lần/chân',
        trailBenefit: 'Mô phỏng trực tiếp động tác power-hiking trên dốc VMM/UTMB.',
        equipment: 'Bục 35–40cm + tạ đơn',
        intensity: 'High',
        isHeavyLeg: true,
      },
      {
        id: 'ex-glute-2',
        name: 'Single-Leg Glute Bridge',
        setsReps: '3 hiệp x 15 lần/chân',
        trailBenefit: 'Kích hoạt cơ mông lớn mà không gây quá tải mệt mỏi trước Long Run.',
        equipment: 'Thảm tập',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-glute-1',
        name: 'Pigeon Pose (Tư thế chim bồ câu)',
        duration: '90 giây / mỗi bên',
        timing: 'Sau chạy trail',
        instruction: 'Giữ hông cân, gập nhẹ thân trước để giãn sâu cơ mông và cơ hình lê.',
      },
      {
        id: 'rec-glute-2',
        name: 'Lăn bóng Lacrosse vùng mông ngoài',
        duration: '60 giây / mỗi bên',
        timing: 'Ngày phục hồi',
        instruction: 'Di chuyển chậm quanh mông nhỡ, thở đều khi gặp điểm căng.',
      },
    ],
  },
  {
    id: 'hamstrings',
    nameVi: 'Gân kheo (Hamstrings)',
    nameEn: 'Hamstrings',
    view: 'back',
    trailRole:
      'Phối hợp với cơ mông tạo lực kéo chân về sau trên dốc bùn trơn và bảo vệ dây chằng gối khi tiếp đất.',
    strengthExercises: [
      {
        id: 'ex-ham-1',
        name: 'Single-Leg Romanian Deadlift (SL-RDL)',
        setsReps: '3 hiệp x 10 lần/chân',
        trailBenefit: 'Vừa tăng sức mạnh gân kheo, vừa rèn thăng bằng cổ chân cho chạy trail.',
        equipment: 'Tạ đơn / Kettlebell',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
      {
        id: 'ex-ham-2',
        name: 'Hamstring Slider Curl (Nằm trượt gót)',
        setsReps: '3 hiệp x 10 lần',
        trailBenefit: 'Tăng sức bền lệch tâm gân kheo, phòng ngừa chuột rút cuối cự ly 100M.',
        equipment: 'Khăn trượt / sàn trơn',
        intensity: 'High',
        isHeavyLeg: true,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-ham-1',
        name: 'Supine Strap Hamstring Stretch',
        duration: '60 giây / mỗi bên',
        timing: 'Sau chạy trail',
        instruction: 'Nằm ngửa dùng dây kéo chân thẳng nhẹ nhàng, không gồng cổ vai.',
      },
      {
        id: 'rec-ham-2',
        name: 'Elephant Walks (Giãn động gân kheo)',
        duration: '2 hiệp x 20 nhịp',
        timing: 'Ngày phục hồi',
        instruction: 'Luân phiên duỗi từng gối nhẹ nhàng giúp tăng độ linh hoạt sau chuỗi leo dốc.',
      },
    ],
  },
  {
    id: 'calves',
    nameVi: 'Bắp chân (Calves)',
    nameEn: 'Gastrocnemius & Soleus',
    view: 'back',
    trailRole:
      'Cơ Soleus gánh tới 6–8x trọng lượng cơ thể khi leo dốc đứng. Bắp chân khoẻ giảm thiểu chuột rút và đau gân Achilles.',
    strengthExercises: [
      {
        id: 'ex-calf-1',
        name: 'Seated Bent-Knee Soleus Raise',
        setsReps: '4 hiệp x 15 lần',
        trailBenefit: 'Tác động trực tiếp cơ dép (Soleus) — nhóm cơ chịu tải lớn nhất khi leo dốc.',
        equipment: 'Tạ đặt trên đùi + bậc kê',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
      {
        id: 'ex-calf-2',
        name: 'Single-Leg Eccentric Calf Raise trên bậc thang',
        setsReps: '3 hiệp x 12 lần/chân',
        trailBenefit: 'Tăng sức bền bắp chân & độ đàn hồi gân Achilles khi chạy dài.',
        equipment: 'Bậc cầu thang',
        intensity: 'Moderate',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-calf-1',
        name: 'Giãn bắp chân gối thẳng & gối chùng (Wall Stretch)',
        duration: '45s thẳng + 45s chùng / chân',
        timing: 'Sau chạy trail',
        instruction: 'Giữ gót chạm sàn hoàn toàn để giãn đủ cả cơ Gastrocnemius và Soleus.',
      },
      {
        id: 'rec-calf-2',
        name: 'Kê chân lên tường (Legs Up the Wall)',
        duration: '8–10 phút',
        timing: 'Trước khi ngủ',
        instruction: 'Hỗ trợ tuần hoàn tĩnh mạch và giảm nặng chân sau buổi Vert Repeats.',
      },
    ],
  },
  {
    id: 'ankles',
    nameVi: 'Cổ chân & Gân Achilles',
    nameEn: 'Ankles & Achilles',
    view: 'both',
    trailRole:
      'Điểm tiếp xúc đầu tiên với đá rời, rễ cây và bùn trơn. Độ ổn định cổ chân quyết định khả năng tránh lật sơ mi lúc mệt mỏi ban đêm.',
    strengthExercises: [
      {
        id: 'ex-ank-1',
        name: 'Single-Leg Balance nhắm mắt / mặt không phẳng',
        setsReps: '3 hiệp x 45 giây/chân',
        trailBenefit: 'Tăng phản xạ cảm thụ bản thể (proprioception) chống lật cổ chân khi chạy đêm.',
        equipment: 'Thảm gấp đôi / đệm mềm',
        intensity: 'Low',
        isHeavyLeg: false,
      },
      {
        id: 'ex-ank-2',
        name: 'Tibialis Raise dựa tường',
        setsReps: '3 hiệp x 20 lần',
        trailBenefit: 'Tăng cường cơ chày trước chống vấp mũi chân và giảm tải đổ dốc.',
        equipment: 'Tường phẳng',
        intensity: 'Low',
        isHeavyLeg: false,
      },
    ],
    recoveryStretches: [
      {
        id: 'rec-ank-1',
        name: 'Ankle CARs (Xoay cổ chân hết biên độ chậm)',
        duration: '10 vòng mỗi chiều / chân',
        timing: 'Ngày phục hồi',
        instruction: 'Giữ cẳng chân cố định, chỉ xoay khớp cổ chân chậm rãi có kiểm soát.',
      },
      {
        id: 'rec-ank-2',
        name: 'Lăn bóng bàn chân (Plantar Fascia Release)',
        duration: '90 giây / mỗi chân',
        timing: 'Sau chạy trail',
        instruction: 'Lăn bóng massage nhẹ dọc gan bàn chân giúp giảm kéo căng lên gân Achilles.',
      },
    ],
  },
];

export const INITIAL_INJURY_LOGS: InjuryLog[] = [
  {
    id: 'inj-achilles-01',
    muscleGroupId: 'ankles',
    side: 'Trái',
    painLevel: 4,
    durationDays: 3,
    symptomDescription:
      'Căng tức nhẹ vùng gân Achilles trái vào 10 phút đầu buổi sáng và sau vòng 4 bài Vert Repeats hôm Thứ 4. Hết căng sau khi khởi động kỹ.',
    redFlags: [],
    status: 'Active',
    recommendedDeloadPct: 15,
    loggedAt: '2026-12-10T08:15:00+07:00',
  },
];
