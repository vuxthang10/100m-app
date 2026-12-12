'use client';

import React, { useState } from 'react';
import {
  AlertOctagon,
  CloudRain,
  MessageSquareText,
  Mountain,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import { Race, RaceReview } from '@/types';
import { getReviewYearWeight } from '@/lib/review-parser';
import { useBlazzie } from '@/context/BlazzieContext';

interface ReviewParserPanelProps {
  race: Race;
}

const SAMPLE_FB_REVIEW =
  'Review thực chiến 2026: Mưa rào chiều hôm trước làm đoạn đường mòn rừng sau CP2 lầy bùn ngập mắt cá, trượt liên tục nếu không mang giày gai 5mm. Đổ dốc đá tai mèo từ đỉnh về CP4 cực kỳ kỹ thuật và đau đùi trước. Đêm xuống gió lạnh 7-10°C trên sống núi. Khá nhiều runner DNF ở CP4 Sử Pán và Đèo Đêm KM143 vì hết giờ COT và đau dạ dày không ăn được.';

export function ReviewParserPanel({ race }: ReviewParserPanelProps) {
  const { addRaceReview } = useBlazzie();
  const [source, setSource] = useState('Facebook Group Vietnam Trail Runners');
  const [year, setYear] = useState<number>(2026);
  const [rawText, setRawText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sortedReviews = [...race.reviews].sort((a, b) => b.year - a.year);

  const handleParseAndAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim() || !source.trim()) return;
    setIsParsing(true);
    setError(null);

    try {
      let parsedTags = null;
      try {
        const res = await fetch('/api/ai/parse-review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            raceId: race.id,
            source: source.trim(),
            year,
            rawText: rawText.trim(),
          }),
        });
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          parsedTags = data.parsed;
        }
      } catch {
        // Fallback below
      }

      if (!parsedTags) {
        const { parseRaceReviewText } = await import('@/lib/review-parser');
        parsedTags = parseRaceReviewText(rawText.trim(), year);
      }

      const newReview: RaceReview = {
        id: `rev-${Date.now()}`,
        raceId: race.id,
        source: source.trim(),
        year,
        rawText: rawText.trim(),
        parsed: parsedTags,
        createdAt: new Date().toISOString(),
      };
      addRaceReview(race.id, newReview);
      setRawText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi bóc tách review');
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-[#E2DFD6] p-5 shadow-xs space-y-5">
      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C] font-bold flex items-center gap-1.5">
          <MessageSquareText className="w-4 h-4" />
          Trình phân tích Review thủ công (Manual Review Parser)
        </div>
        <p className="text-xs text-[#64748B] mt-1">
          Dán bài review thực tế (từ Facebook, blog, diễn đàn). Bắt buộc nhập{' '}
          <strong className="text-[#14191F]">Nguồn</strong> và{' '}
          <strong className="text-[#14191F]">Năm</strong> vì route thay đổi theo từng năm —
          AI sẽ tự động bóc tách thành 4 thẻ cấu trúc và đánh trọng số ưu tiên năm gần nhất.
        </p>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleParseAndAdd}
        className="rounded-xl bg-[#F9F8F5] border border-[#E2DFD6] p-4 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="sm:col-span-2 block">
            <span className="text-xs font-bold text-[#14191F]">
              Nguồn review (Source) <span className="text-red-600">*</span>
            </span>
            <input
              id="input-review-source"
              type="text"
              required
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="VD: Facebook Group Vietnam Trail Runners, Blog cá nhân..."
              className="mt-1 w-full rounded-xl border border-[#C9C5B9] bg-white px-3 py-2 text-xs font-semibold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-[#14191F]">
              Năm thi đấu (Year) <span className="text-red-600">*</span>
            </span>
            <select
              id="input-review-year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#C9C5B9] bg-white px-3 py-2 text-xs font-mono font-bold text-[#14191F] focus:outline-none focus:border-[#EA580C]"
            >
              {[2026, 2025, 2024, 2023, 2022, 2021].map((yr) => (
                <option key={yr} value={yr}>
                  Năm {yr} (Trọng số {Math.round(getReviewYearWeight(yr) * 100)}%)
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#14191F]">
              Nội dung bài review (Copy/Paste)
            </span>
            <button
              id="btn-fill-sample-review"
              type="button"
              onClick={() => setRawText(SAMPLE_FB_REVIEW)}
              className="text-[11px] font-bold text-[#EA580C] hover:text-[#C2410C]"
            >
              + Dán mẫu review Facebook
            </button>
          </div>
          <textarea
            id="input-review-text"
            rows={3}
            required
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Dán đoạn review về bùn lầy, độ dốc kỹ thuật, nhiệt độ ngày/đêm, điểm hay DNF..."
            className="mt-1 w-full rounded-xl border border-[#C9C5B9] bg-white px-3 py-2.5 text-xs text-[#14191F] focus:outline-none focus:border-[#EA580C]"
          />
        </label>

        {error && (
          <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5">
            {error}
          </div>
        )}

        <div className="flex justify-end">
          <button
            id="btn-parse-review"
            type="submit"
            disabled={isParsing || !rawText.trim() || !source.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-50 text-white text-xs font-bold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isParsing
              ? 'AI đang bóc tách 4 thẻ...'
              : 'Phân tích AI thành 4 thẻ & Cập nhật Verdict'}
          </button>
        </div>
      </form>

      {/* Parsed Review Cards (Sorted newest year first) */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold text-[#14191F]">
            Dữ liệu Review đã bóc tách ({sortedReviews.length})
          </span>
          <span className="font-mono text-[11px] text-[#64748B]">
            Sắp xếp ưu tiên năm gần nhất
          </span>
        </div>

        {sortedReviews.map((rev) => {
          const weightPct = Math.round(getReviewYearWeight(rev.year) * 100);
          return (
            <article
              key={rev.id}
              className="rounded-2xl border border-[#E2DFD6] p-4 bg-[#FAF9F6] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-md bg-[#14191F] text-white font-mono font-bold">
                    Năm {rev.year}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-orange-50 text-[#C2410C] border border-orange-200 font-mono text-[11px] font-bold">
                    Trọng số AI: {weightPct}%
                  </span>
                  <span className="font-bold text-[#14191F]">{rev.source}</span>
                </div>
                {rev.authorNote && (
                  <span className="text-[11px] font-mono text-[#64748B]">{rev.authorNote}</span>
                )}
              </div>

              {/* 4 Structured Tags Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {/* 1. Mud Level */}
                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <CloudRain className="w-3 h-3 text-amber-700" />
                      Mức độ bùn
                    </span>
                    <span className="font-bold text-amber-800">
                      {rev.parsed.mudLevel.rating}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#334155] leading-snug">
                    {rev.parsed.mudLevel.summary}
                  </p>
                </div>

                {/* 2. Technicality */}
                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <Mountain className="w-3 h-3 text-[#EA580C]" />
                      Độ kỹ thuật
                    </span>
                    <span className="font-bold text-[#C2410C]">
                      {rev.parsed.technicality.rating}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#334155] leading-snug">
                    {rev.parsed.technicality.summary}
                  </p>
                </div>

                {/* 3. Temperature */}
                <div className="bg-white rounded-xl p-3 border border-[#E2DFD6]">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#64748B]">
                    <span className="flex items-center gap-1">
                      <Thermometer className="w-3 h-3 text-sky-700" />
                      Nhiệt độ
                    </span>
                    <span className="font-bold text-sky-800">
                      {rev.parsed.temperature.rangeLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#334155] leading-snug">
                    {rev.parsed.temperature.summary}
                  </p>
                </div>

                {/* 4. Common DNF Points */}
                <div className="bg-white rounded-xl p-3 border border-red-200/80">
                  <div className="flex items-center gap-1 text-[10px] font-mono uppercase text-red-700 font-bold">
                    <AlertOctagon className="w-3 h-3" />
                    Điểm hay DNF
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[11px] text-[#334155]">
                    {rev.parsed.commonDnfPoints.map((pt, idx) => (
                      <li key={idx} className="leading-snug">
                        • {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <details className="text-[11px] text-[#64748B]">
                <summary className="cursor-pointer hover:text-[#14191F] font-semibold">
                  Xem nội dung review gốc
                </summary>
                <p className="mt-1.5 p-2.5 rounded-lg bg-white border border-[#ECEAE3] text-[#4B5563] leading-relaxed">
                  {rev.rawText}
                </p>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
