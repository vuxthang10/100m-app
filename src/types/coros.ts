/**
 * COMPLIANCE GUARD:
 * Strava API is strictly prohibited as a data source for any AI/ML coaching or analysis features.
 * Blazzie standardizes on COROS MCP (Model Context Protocol) as its primary telemetry ingestion adapter.
 */
export const AI_DATA_SOURCE_POLICY = {
  allowedProviders: ['COROS_MCP', 'MANUAL_USER_LOG', 'USER_UPLOADED_GPX'] as const,
  prohibitedProviders: ['STRAVA_API'] as const,
  enforcementNote:
    'Tuân thủ chính sách dữ liệu: Không sử dụng Strava API cho bất kỳ tính năng AI nào. Đồng bộ qua COROS MCP.',
} as const;

export type CorosConnectionState = 'connected' | 'syncing' | 'disconnected' | 'error';

export interface CorosActivity {
  corosActivityId: string;
  name: string;
  sportType: 'TrailRun' | 'Run' | 'Strength' | 'Hike';
  startTime: string;
  distanceKm: number;
  elevationGainM: number;
  durationMin: number;
  avgHeartRateBpm?: number;
  trainingLoad?: number;
  deviceModel: string;
}

export interface CorosSyncStatus {
  provider: 'COROS_MCP';
  mcpEndpoint: string;
  connectionState: CorosConnectionState;
  deviceName: string;
  athleteHandle: string;
  lastSyncedAt: string;
  syncedActivitiesCount: number;
  trainingLoad7d: number;
  baseFitness: number;
  fatigueIndex: number;
  stravaAiBlocked: true;
}

export interface CorosSyncResult {
  syncedAt: string;
  newActivities: CorosActivity[];
  status: CorosSyncStatus;
  message: string;
}

export interface CorosSyncAdapter {
  readonly providerName: 'COROS_MCP';
  getStatus(): Promise<CorosSyncStatus>;
  syncRecentWorkouts(sinceIsoDate?: string): Promise<CorosSyncResult>;
  fetchTrainingMetrics(): Promise<{
    trainingLoad7d: number;
    baseFitness: number;
    fatigueIndex: number;
  }>;
}
