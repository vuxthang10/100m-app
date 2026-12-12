import {
  AI_DATA_SOURCE_POLICY,
  CorosActivity,
  CorosSyncAdapter,
  CorosSyncResult,
  CorosSyncStatus,
} from '@/types';

const INITIAL_STATUS: CorosSyncStatus = {
  provider: 'COROS_MCP',
  mcpEndpoint: process.env.COROS_MCP_ENDPOINT ?? 'mcp://coros-training-hub.local/v1',
  connectionState: 'connected',
  deviceName: 'COROS VERTIX 2S (Alpine)',
  athleteHandle: 'minh.trail100m',
  lastSyncedAt: '2026-12-11T06:42:00+07:00',
  syncedActivitiesCount: 48,
  trainingLoad7d: 782,
  baseFitness: 84,
  fatigueIndex: 71,
  stravaAiBlocked: true,
};

const MOCK_INCOMING_COROS_ACTIVITIES: CorosActivity[] = [
  {
    corosActivityId: 'COROS-20261211-001',
    name: 'Sóc Sơn Vert Repeats — Hàm Lợn Ridge',
    sportType: 'TrailRun',
    startTime: '2026-12-11T05:30:00+07:00',
    distanceKm: 18.4,
    elevationGainM: 1180,
    durationMin: 152,
    avgHeartRateBpm: 151,
    trainingLoad: 164,
    deviceModel: 'COROS VERTIX 2S',
  },
];

/**
 * Concrete CorosSyncAdapter implementation prepared for live COROS MCP server wiring.
 * Explicitly enforces Strava-free AI policy.
 */
export class CorosMcpAdapter implements CorosSyncAdapter {
  public readonly providerName = 'COROS_MCP' as const;
  private status: CorosSyncStatus = { ...INITIAL_STATUS };

  async getStatus(): Promise<CorosSyncStatus> {
    return { ...this.status };
  }

  async syncRecentWorkouts(sinceIsoDate?: string): Promise<CorosSyncResult> {
    // Architectural guard verifying policy integrity
    if ((AI_DATA_SOURCE_POLICY.prohibitedProviders as readonly string[]).includes(this.providerName)) {
      throw new Error('Policy violation: Prohibited AI data source.');
    }

    const nowIso = new Date().toISOString();
    const newActivities = MOCK_INCOMING_COROS_ACTIVITIES.filter((act) =>
      sinceIsoDate ? act.startTime >= sinceIsoDate : true
    );

    this.status = {
      ...this.status,
      connectionState: 'connected',
      lastSyncedAt: nowIso,
      syncedActivitiesCount: this.status.syncedActivitiesCount + newActivities.length,
      trainingLoad7d: 814,
      baseFitness: 85,
      fatigueIndex: 74,
    };

    return {
      syncedAt: nowIso,
      newActivities,
      status: { ...this.status },
      message: `Đã đồng bộ ${newActivities.length} buổi tập mới từ ${this.status.deviceName} qua COROS MCP (Không qua Strava API).`,
    };
  }

  async fetchTrainingMetrics() {
    return {
      trainingLoad7d: this.status.trainingLoad7d,
      baseFitness: this.status.baseFitness,
      fatigueIndex: this.status.fatigueIndex,
    };
  }
}

export const corosMcpAdapter = new CorosMcpAdapter();
