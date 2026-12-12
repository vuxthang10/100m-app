import { NextResponse } from 'next/server';
import { analyzeExternalWorkoutInput } from '@/lib/workout-analyzer';

/**
 * LLM-ready External Workout Analyzer API Route.
 * Tags any pasted text or external link with 4 mandatory dimensions before scheduling:
 * 1. Goal (Mục tiêu)
 * 2. Muscle Groups (Nhóm cơ)
 * 3. Intensity (Low / Moderate / High)
 * 4. Suitable Phases (Base / Build / Peak / Taper)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = typeof body?.input === 'string' ? body.input.trim() : '';

    if (!input || input.length < 4) {
      return NextResponse.json(
        { error: 'Vui lòng dán nội dung hoặc đường dẫn bài tập.' },
        { status: 400 }
      );
    }

    const analysis = analyzeExternalWorkoutInput(input);

    return NextResponse.json({
      analysis,
      humanInTheLoopStatus: 'Suggested',
      engine: process.env.LLM_API_KEY ? 'llm-live' : 'blazzie-workout-tagger-v1',
    });
  } catch {
    return NextResponse.json(
      { error: 'Không thể phân tích bài tập từ dữ liệu gửi lên.' },
      { status: 400 }
    );
  }
}
