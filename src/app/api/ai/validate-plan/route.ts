import { NextResponse } from 'next/server';
import { evaluateSchedulingConstraints } from '@/lib/scheduling-rules';
import { InjuryLog, TrainingPlan } from '@/types';

/**
 * AI Scheduling Constraints Validator API Route.
 * Enforces:
 * - Weekly volume ramp cap
 * - Hard Rule: No Heavy Leg Strength immediately before Long Run
 * - Mandatory deload week cadence
 * - Trail muscle coverage
 * - Injury safety deload (strictly non-diagnostic)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const plan = body?.plan as TrainingPlan | undefined;
    const weekNumber = Number(body?.weekNumber ?? plan?.currentWeekNumber ?? 1);
    const injuries = (body?.injuries as InjuryLog[] | undefined) ?? [];

    if (!plan || !Array.isArray(plan.workouts)) {
      return NextResponse.json(
        { error: 'Thiếu dữ liệu TrainingPlan hợp lệ để kiểm tra luật xếp lịch.' },
        { status: 400 }
      );
    }

    const violations = evaluateSchedulingConstraints(plan, weekNumber, injuries);

    return NextResponse.json({
      weekNumber,
      isValid: violations.filter((v) => v.severity === 'critical').length === 0,
      violations,
      medicalDisclaimer:
        'Blazzie chỉ kiểm tra rủi ro tải trọng và cảnh báo triệu chứng — tuyệt đối không chẩn đoán y khoa.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Lỗi kiểm tra luật xếp giáo án.' },
      { status: 400 }
    );
  }
}
