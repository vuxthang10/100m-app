export type MudLevel = 'Low' | 'Moderate' | 'High' | 'Extreme';
export type TechnicalityLevel = 'Runable' | 'Moderate' | 'Technical' | 'Extreme';

export interface GpxProfilePoint {
  /** Cumulative distance from start in kilometers */
  distanceKm: number;
  /** Elevation above sea level in meters */
  elevationM: number;
  /** Local grade percentage */
  gradePct: number;
  /** Optional aid station / checkpoint label */
  checkpoint?: string;
}

export interface RaceWeatherProfile {
  dayTempRangeC: string;
  nightTempRangeC: string;
  humidityPct: number;
  rainProbabilityPct: number;
  windExposure: 'Low' | 'Moderate' | 'High';
  summary: string;
}

export interface ParsedReviewTags {
  mudLevel: {
    rating: MudLevel;
    summary: string;
  };
  technicality: {
    rating: TechnicalityLevel;
    summary: string;
  };
  temperature: {
    rangeLabel: string;
    summary: string;
  };
  commonDnfPoints: string[];
}

export interface RaceReview {
  id: string;
  raceId: string;
  source: string;
  year: number;
  authorNote?: string;
  rawText: string;
  parsed: ParsedReviewTags;
  createdAt: string;
}

export interface RaceVerdict {
  overallDifficultyScore: number; // 0 - 100
  difficultyTier: 'Challenging' | 'Brutal' | 'Extreme 100M';
  recencyWeightSummary: string;
  dominantChallenges: string[];
  trainingPriorities: string[];
  verdictSummary: string;
  estimatedCutoffRisk: 'Low' | 'Moderate' | 'High';
}

export interface Race {
  id: string;
  name: string;
  shortName: string;
  location: string;
  country: string;
  raceDate: string; // ISO date YYYY-MM-DD
  distanceKm: number;
  elevationGainM: number;
  elevationLossM: number;
  maxAltitudeM: number;
  cutoffHours: number;
  itraPoints: number;
  terrainSummary: string;
  terrainBreakdown: {
    singletrackPct: number;
    technicalRockMudPct: number;
    fireRoadPct: number;
    pavedPct: number;
  };
  weather: RaceWeatherProfile;
  gpxFileName?: string;
  gpxProfile: GpxProfilePoint[];
  reviews: RaceReview[];
  isTarget: boolean;
}
