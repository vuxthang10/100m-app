import { NextResponse } from 'next/server';
import { corosMcpAdapter } from '@/lib/coros-mcp-adapter';
import { AI_DATA_SOURCE_POLICY } from '@/types';

/**
 * COROS MCP Sync Route
 * Policy: Strictly excludes Strava API from AI data ingestion pipelines.
 */
export async function GET() {
  const status = await corosMcpAdapter.getStatus();
  return NextResponse.json(
    {
      status,
      policy: AI_DATA_SOURCE_POLICY,
    },
    {
      headers: {
        'X-Blazzie-Data-Policy': 'COROS-MCP-ONLY-NO-STRAVA-AI',
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    let sinceIsoDate: string | undefined;
    try {
      const body = await request.json();
      if (body && typeof body.sinceIsoDate === 'string') {
        sinceIsoDate = body.sinceIsoDate;
      }
      if (body && body.provider === 'STRAVA_API') {
        return NextResponse.json(
          {
            error:
              'Từ chối đồng bộ: Strava API bị cấm làm nguồn dữ liệu cho tính năng AI trên Blazzie.',
          },
          { status: 403 }
        );
      }
    } catch {
      // Empty POST body is valid
    }

    const result = await corosMcpAdapter.syncRecentWorkouts(sinceIsoDate);
    return NextResponse.json(
      {
        ...result,
        policy: AI_DATA_SOURCE_POLICY,
      },
      {
        headers: {
          'X-Blazzie-Data-Policy': 'COROS-MCP-ONLY-NO-STRAVA-AI',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Đồng bộ COROS MCP thất bại.',
      },
      { status: 500 }
    );
  }
}
