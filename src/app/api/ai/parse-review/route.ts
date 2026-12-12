import { NextResponse } from 'next/server';
import { getReviewYearWeight, parseRaceReviewText } from '@/lib/review-parser';

/**
 * LLM-ready Race Review Parser API Route.
 * Accepts raw user-pasted review text + mandatory Source & Year,
 * and returns 4 structured tags (Mud level, Technicality, Temperature, Common DNF points).
 *
 * Plug in your LLM SDK (e.g. Gemini / OpenAI) inside this handler when ready for production.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawText = typeof body?.rawText === 'string' ? body.rawText.trim() : '';
    const source = typeof body?.source === 'string' ? body.source.trim() : '';
    const year = Number(body?.year);

    if (!rawText || rawText.length < 10) {
      return NextResponse.json(
        { error: 'Vui lòng dán nội dung review tối thiểu 10 ký tự.' },
        { status: 400 }
      );
    }

    if (!source) {
      return NextResponse.json(
        { error: 'Bắt buộc nhập Nguồn review (Source).' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(year) || year < 2015 || year > 2030) {
      return NextResponse.json(
        { error: 'Vui lòng nhập Năm thi đấu hợp lệ (2015–2030).' },
        { status: 400 }
      );
    }

    const parsed = parseRaceReviewText(rawText, year);
    const recencyWeight = getReviewYearWeight(year);

    return NextResponse.json({
      source,
      year,
      recencyWeight,
      parsed,
      engine: process.env.LLM_API_KEY ? 'llm-live' : 'blazzie-structured-parser-v1',
    });
  } catch {
    return NextResponse.json(
      { error: 'Payload không hợp lệ khi phân tích review.' },
      { status: 400 }
    );
  }
}
