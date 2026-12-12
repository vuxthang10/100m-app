import {
  MudLevel,
  ParsedReviewTags,
  Race,
  RaceVerdict,
  TechnicalityLevel,
} from '@/types';

/**
 * Deterministic NLP/keyword extractor (LLM-ready adapter interface).
 * Used as fallback when no external LLM API key is configured, returning the exact
 * 4 structured tags required by Blazzie: Mud Level, Technicality, Temperature, Common DNF Points.
 */
export function parseRaceReviewText(rawText: string, year: number): ParsedReviewTags {
  const lower = rawText.toLowerCase();

  // 1. Mud level
  let mudRating: MudLevel = 'Moderate';
  let mudSummary = 'Có một số đoạn ẩm ướt, đất trơn cục bộ khi trời sương hoặc mưa nhẹ.';
  if (/(lầy|bùn ngập|bùn lún|bùn dày|trượt như trượt băng|mudfest|siêu bùn|ngập mắt cá)/i.test(lower)) {
    mudRating = 'Extreme';
    mudSummary = 'Bùn lầy dày đặc, dễ hút giày và gây trượt ngã liên tục. Bắt buộc gai đế sâu >= 5mm.';
  } else if (/(bùn|trơn|mưa lớn|nhão|sình|mud|slippery)/i.test(lower)) {
    mudRating = 'High';
    mudSummary = 'Nhiều đoạn bùn trơn sau mưa, đặc biệt trên đường mòn rừng và dốc xuống.';
  } else if (/(khô ráo|đất cứng|ít bùn|dry|hardpack)/i.test(lower)) {
    mudRating = 'Low';
    mudSummary = 'Đường chạy tương đối khô ráo, độ bám ổn định, ít bùn lầy.';
  }

  // 2. Technicality
  let techRating: TechnicalityLevel = 'Moderate';
  let techSummary = 'Kết hợp đường mòn singletrack vừa phải và đường đất rộng có thể chạy đều.';
  if (/(đá tai mèo|vách đá|bò bằng 4 chân|siêu kỹ thuật|rễ cây dày|dốc đứng|scramb|technical extreme)/i.test(lower)) {
    techRating = 'Extreme';
    techSummary = 'Địa hình cực kỹ thuật với đá sắc, rễ cây dày và dốc gắt đòi hỏi gậy leo núi & cổ chân khoẻ.';
  } else if (/(kỹ thuật|đá lởm chởm|dốc gắt|đổ dốc gắt|singletrack hẹp|technical|rocky|steep)/i.test(lower)) {
    techRating = 'Technical';
    techSummary = 'Nhiều đoạn singletrack kỹ thuật, đá rời và đổ dốc dài gây áp lực lớn lên cơ đùi trước.';
  } else if (/(dễ chạy|runable|đường nhựa|đường bê tông|fire road|êm)/i.test(lower)) {
    techRating = 'Runable';
    techSummary = 'Phần lớn địa hình có thể chạy liên tục, độ kỹ thuật thấp.';
  }

  // 3. Temperature
  let rangeLabel = '14°C – 26°C';
  let tempSummary = 'Thời tiết biến thiên giữa ngày và đêm, cần mang áo gió nhẹ cho chặng đêm.';
  const tempMatch = rawText.match(/(\d{1,2})\s*[-–~]\s*(\d{1,2})\s*°?\s*c/i);
  if (tempMatch) {
    rangeLabel = `${tempMatch[1]}°C – ${tempMatch[2]}°C`;
    tempSummary = `Biên độ nhiệt ghi nhận thực tế năm ${year}: ${rangeLabel}. Cần tính toán layer quần áo và điện giải.`;
  } else if (/(lạnh buốt|rét|gió lạnh|dưới 5 độ|0 độ|hypothermia|freezing|tuyết)/i.test(lower)) {
    rangeLabel = '2°C – 14°C';
    tempSummary = 'Đêm trên đỉnh núi rất lạnh và có gió mạnh, nguy cơ hạ thân nhiệt cao nếu dừng lâu.';
  } else if (/(nắng gắt|nóng ẩm|oi bức|sốc nhiệt|35 độ|32 độ|heat|humid)/i.test(lower)) {
    rangeLabel = '22°C – 34°C';
    tempSummary = 'Ban ngày nắng nóng độ ẩm cao, dễ chuột rút và mất nước mạnh giữa các trạm CP.';
  } else if (/(mát mẻ|sương mù|se lạnh|lạnh về đêm|chilly)/i.test(lower)) {
    rangeLabel = '10°C – 22°C';
    tempSummary = 'Ban ngày mát mẻ nhưng nhiệt độ giảm nhanh khi vào đêm và qua thung lũng sương mù.';
  }

  // 4. Common DNF Points
  const dnfPoints: string[] = [];
  const cpMatches = rawText.match(/(?:cp\s*\d+|km\s*\d{2,3}|trạm\s+[^\.,;\n]{3,28}|đèo\s+[^\.,;\n]{3,25})/gi);
  if (cpMatches) {
    for (const m of cpMatches) {
      const cleaned = m.trim();
      if (!dnfPoints.some((d) => d.toLowerCase() === cleaned.toLowerCase())) {
        dnfPoints.push(cleaned);
      }
    }
  }
  if (/(cutoff|cot|hết giờ|gắt giờ)/i.test(lower)) {
    dnfPoints.push('Áp lực Cut-off (COT) gắt ở nửa sau đường chạy');
  }
  if (/(đêm thứ|mất ngủ|buồn ngủ|ảo giác|sleep)/i.test(lower)) {
    dnfPoints.push('Đêm thứ 2 (suy kiệt & buồn ngủ sau km 100)');
  }
  if (/(dạ dày|nôn|không ăn|gi|bụng|chuột rút)/i.test(lower)) {
    dnfPoints.push('Rối loạn tiêu hoá & chuột rút sau các con dốc dài');
  }
  if (dnfPoints.length === 0) {
    dnfPoints.push('Chặng chuyển giao ngày-đêm (km 75–110) do tụt năng lượng');
  }

  return {
    mudLevel: { rating: mudRating, summary: mudSummary },
    technicality: { rating: techRating, summary: techSummary },
    temperature: { rangeLabel, summary: tempSummary },
    commonDnfPoints: dnfPoints.slice(0, 4),
  };
}

/**
 * Computes recency weight for a review year.
 * Routes change year over year, so recent reviews weigh substantially more in the AI Race Verdict.
 */
export function getReviewYearWeight(year: number, referenceYear = 2026): number {
  const age = Math.max(0, referenceYear - year);
  if (age <= 1) return 1.0;
  if (age === 2) return 0.75;
  if (age === 3) return 0.5;
  return 0.3;
}

const MUD_SCORE: Record<MudLevel, number> = {
  Low: 25,
  Moderate: 52,
  High: 78,
  Extreme: 95,
};

const TECH_SCORE: Record<TechnicalityLevel, number> = {
  Runable: 30,
  Moderate: 55,
  Technical: 80,
  Extreme: 96,
};

/**
 * Synthesizes GPX metrics + Weather + Year-weighted Reviews into an AI Race Verdict.
 */
export function computeRaceVerdict(race: Race): RaceVerdict {
  // Base physical difficulty from GPX distance, elevation gain, and cutoff density
  const elevPerKm = race.distanceKm > 0 ? race.elevationGainM / race.distanceKm : 50;
  const gpxScore = Math.min(
    100,
    Math.round(
      (race.distanceKm / 170) * 35 +
        (race.elevationGainM / 10000) * 45 +
        Math.min(20, (elevPerKm / 65) * 20)
    )
  );

  // Weather stress score
  const weatherScore = Math.min(
    100,
    Math.round(
      race.weather.rainProbabilityPct * 0.45 +
        race.weather.humidityPct * 0.3 +
        (race.weather.windExposure === 'High'
          ? 28
          : race.weather.windExposure === 'Moderate'
          ? 16
          : 8)
    )
  );

  // Recency-weighted review scores
  let weightedMud = 55;
  let weightedTech = 65;
  let recencyWeightSummary = 'Chưa có review thực địa — đánh giá dựa trên GPX và thời tiết.';

  if (race.reviews.length > 0) {
    let totalW = 0;
    let mudAcc = 0;
    let techAcc = 0;

    const sortedReviews = [...race.reviews].sort((a, b) => b.year - a.year);
    for (const r of sortedReviews) {
      const w = getReviewYearWeight(r.year);
      totalW += w;
      mudAcc += MUD_SCORE[r.parsed.mudLevel.rating] * w;
      techAcc += TECH_SCORE[r.parsed.technicality.rating] * w;
    }

    weightedMud = Math.round(mudAcc / totalW);
    weightedTech = Math.round(techAcc / totalW);

    const latestYear = sortedReviews[0].year;
    const oldestYear = sortedReviews[sortedReviews.length - 1].year;
    recencyWeightSummary =
      sortedReviews.length === 1
        ? `Trọng số ưu tiên review năm ${latestYear} (100%).`
        : `Tổng hợp ${sortedReviews.length} review (${oldestYear}–${latestYear}), ưu tiên cao nhất dữ liệu năm ${latestYear} (trọng số ${Math.round(
            getReviewYearWeight(latestYear) * 100
          )}%).`;
  }

  const overallDifficultyScore = Math.min(
    99,
    Math.max(
      45,
      Math.round(gpxScore * 0.45 + weightedTech * 0.25 + weightedMud * 0.15 + weatherScore * 0.15)
    )
  );

  const difficultyTier: RaceVerdict['difficultyTier'] =
    overallDifficultyScore >= 84
      ? 'Extreme 100M'
      : overallDifficultyScore >= 70
      ? 'Brutal'
      : 'Challenging';

  const dominantChallenges: string[] = [];
  if (race.elevationGainM >= 7500) {
    dominantChallenges.push(
      `Tích luỹ độ cao khắc nghiệt (${race.elevationGainM.toLocaleString()}m D+ / ${race.distanceKm} km)`
    );
  }
  if (weightedMud >= 72) {
    dominantChallenges.push('Bùn lầy trơn trượt mức cao — tốn lực giữ thăng bằng & dễ phồng rộp chân');
  }
  if (weightedTech >= 75) {
    dominantChallenges.push('Địa hình kỹ thuật & đổ dốc gắt gây quá tải lệch tâm cơ đùi trước (Quads)');
  }
  if (race.weather.humidityPct >= 78 || race.weather.rainProbabilityPct >= 55) {
    dominantChallenges.push(
      `Thời tiết ẩm/mưa (${race.weather.rainProbabilityPct}% mưa, ẩm ${race.weather.humidityPct}%) tăng nguy cơ hạ thân nhiệt về đêm`
    );
  }
  if (dominantChallenges.length < 3) {
    dominantChallenges.push(`Thời gian chạy dài xuyên đêm (Cut-off ${race.cutoffHours} giờ)`);
  }

  const trainingPriorities: string[] = [
    `Tích luỹ tối thiểu ${Math.round(race.elevationGainM * 0.35).toLocaleString()}–${Math.round(
      race.elevationGainM * 0.5
    ).toLocaleString()}m D+/tuần ở giai đoạn Peak`,
    weightedTech >= 72
      ? 'Ưu tiên bài bổ trợ Đùi trước lệch tâm (Eccentric Quads) & Cổ chân chống lật sơ mi'
      : 'Ưu tiên chạy sức bền Zone 2 liên tục & duy trì nhịp power-hiking đều',
    weightedMud >= 70
      ? 'Tập làm quen gậy leo núi (poles) trên dốc trơn và test giày gai sâu >= 5mm'
      : 'Tập chiến lược dinh dưỡng 60–80g carb/giờ trong các buổi Long Run back-to-back',
  ];

  const estimatedCutoffRisk: RaceVerdict['estimatedCutoffRisk'] =
    overallDifficultyScore >= 85 || race.cutoffHours <= 42
      ? 'High'
      : overallDifficultyScore >= 72
      ? 'Moderate'
      : 'Low';

  const verdictSummary = `${race.shortName} đạt chỉ số khắc nghiệt ${overallDifficultyScore}/100 (${difficultyTier}). Với ${race.distanceKm} km và ${race.elevationGainM.toLocaleString()}m D+, điểm quyết định finish nằm ở khả năng bảo toàn cơ đùi trước khi đổ dốc, quản lý nhiệt độ (${race.weather.nightTempRangeC} ban đêm) và vượt qua các điểm hay DNF được ghi nhận ở các mùa gần nhất.`;

  return {
    overallDifficultyScore,
    difficultyTier,
    recencyWeightSummary,
    dominantChallenges,
    trainingPriorities,
    verdictSummary,
    estimatedCutoffRisk,
  };
}
