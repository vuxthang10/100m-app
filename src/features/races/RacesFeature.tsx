'use client';

import React, { useRef, useState } from 'react';
import { Check, MessageSquarePlus, Upload } from 'lucide-react';
import { Badge, Button, Modal } from '@/components/ui';
import { MockRaceItem, ViewMode } from '@/data/mockData';
import { DotMatrixRidgeCanvas } from './DotMatrixRidgeCanvas';
import { RacesEmpty, RacesError, RacesSkeleton } from './RacesStates';

interface RacesFeatureProps {
  races: MockRaceItem[];
  targetRaceId: MockRaceItem['id'];
  onSetTargetRace: (id: MockRaceItem['id']) => void;
  viewMode: ViewMode;
  effectiveTheme: 'light' | 'dark';
  onRestoreDemo: () => void;
}

interface CustomGpxOverlay {
  filename: string;
  profile: number[];
  minElevM: number;
  maxElevM: number;
}

export function RacesFeature({
  races,
  targetRaceId,
  onSetTargetRace,
  viewMode,
  effectiveTheme,
  onRestoreDemo,
}: RacesFeatureProps) {
  const [selectedId, setSelectedId] = useState<MockRaceItem['id']>(targetRaceId);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewSource, setReviewSource] = useState('');
  const [reviewYear, setReviewYear] = useState('2025');
  const [customReviewInfo, setCustomReviewInfo] = useState<
    Record<string, { sourceLine: string; mud: string; tech: string; temp: string; dnf: string }>
  >({});
  const [customGpx, setCustomGpx] = useState<Record<string, CustomGpxOverlay>>({});
  const gpxInputRef = useRef<HTMLInputElement | null>(null);

  if (viewMode === 'loading') return <RacesSkeleton />;
  if (viewMode === 'empty') {
    return (
      <RacesEmpty
        onOpenReviewModal={() => setReviewModalOpen(true)}
        onRestoreDemo={onRestoreDemo}
      />
    );
  }
  if (viewMode === 'error') {
    return <RacesError onRetry={onRestoreDemo} />;
  }

  const selectedRace = races.find((r) => r.id === selectedId) ?? races[0];
  const isTarget = selectedRace.id === targetRaceId;
  const customReview = customReviewInfo[selectedRace.id];
  const activeGpx = customGpx[selectedRace.id];

  const handleAnalyzeReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setReviewModalOpen(false);
      return;
    }
    const lower = reviewText.toLowerCase();
    const mud = /(bùn|lầy|trơn|mưa)/i.test(lower) ? 'Cao (4/5) — trơn bùn' : 'Thấp (2/5) — khô ráo';
    const tech = /(đá|kỹ thuật|dốc|rễ)/i.test(lower)
      ? 'Cao (4/5) — nhiều đá rễ'
      : 'Trung bình (3/5)';
    const temp = /(lạnh|2°c|8°c|gió)/i.test(lower)
      ? 'Lạnh đêm · Chênh 15°C'
      : 'Nóng ẩm ngày/đêm';
    const dnf = /(km|cp|champex|sử pán)/i.test(lower)
      ? 'Nửa sau chặng đêm (CP chính)'
      : 'Km 100+ (COT & mệt mỏi)';

    setCustomReviewInfo((prev) => ({
      ...prev,
      [selectedRace.id]: {
        sourceLine: `Nguồn: ${reviewSource.trim() || 'Review thủ công'} · Năm ${
          reviewYear.trim() || '2025'
        } (route có thể đổi)`,
        mud,
        tech,
        temp,
        dnf,
      },
    }));
    setReviewText('');
    setReviewSource('');
    setReviewYear('2025');
    setReviewModalOpen(false);
  };

  const handleGpxFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const matches = Array.from(text.matchAll(/<ele>([0-9.\-]+)<\/ele>/g)).map((m) =>
        parseFloat(m[1])
      );
      if (matches.length >= 4) {
        const minE = Math.min(...matches);
        const maxE = Math.max(...matches);
        const span = Math.max(1, maxE - minE);
        const buckets = 16;
        const sampled: number[] = [];
        for (let i = 0; i < buckets; i++) {
          const idx = Math.min(
            matches.length - 1,
            Math.round((i / (buckets - 1)) * (matches.length - 1))
          );
          sampled.push(Math.max(0.12, Math.min(0.95, (matches[idx] - minE) / span)));
        }
        setCustomGpx((prev) => ({
          ...prev,
          [selectedRace.id]: {
            filename: file.name,
            profile: sampled,
            minElevM: Math.round(minE),
            maxElevM: Math.round(maxE),
          },
        }));
      }
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-5 md:pt-6 flex flex-col gap-5">
      {/* ================= HAIRLINE PAGE HEADER ================= */}
      <header className="pb-4 border-b border-[var(--rule)] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink-2)]">
            Sắp đối mặt với cái gì? · Đặt căn cứ xếp giáo án
          </div>
          <h1 className="mt-1 text-[24px] sm:text-[30px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[var(--ink)]">
            Races · Phân tích giải 100 Mile
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-2)]">
            Đọc địa hình dot-matrix từ GPX, đối chiếu thời tiết và bóc tách review thực tế theo năm.
          </p>
        </div>

        <Button
          id="btn-open-review"
          variant="outline"
          size="md"
          onClick={() => setReviewModalOpen(true)}
          className="self-start sm:self-end shrink-0"
        >
          <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
          <span>Dán review thủ công</span>
        </Button>
      </header>

      {/* ================= COMPACT MOBILE RACE SWITCHER (KEEPS DETAIL + DOT-MATRIX ABOVE FOLD) ================= */}
      <div
        role="tablist"
        aria-label="Chọn giải 100M"
        className="grid lg:hidden grid-cols-3 bg-[var(--surface-tint)] p-1 rounded-[8px] border border-[var(--rule)] gap-1"
      >
        {races.map((race) => {
          const selected = race.id === selectedRace.id;
          return (
            <button
              key={race.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setSelectedId(race.id)}
              className={`min-h-[36px] px-2 py-1.5 rounded-[6px] text-xs font-bold cursor-pointer border transition-colors truncate ${
                selected
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                  : 'border-transparent text-[var(--ink-2)]'
              }`}
            >
              {race.shortCode} · D-{race.daysCountdown}
            </button>
          );
        })}
      </div>

      {/* ================= 2-COLUMN HAIRLINE WORKSPACE ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.40fr)_minmax(0,1fr)] gap-8 items-start">
        {/* LEFT (DESKTOP): HAIRLINE RACE LEDGER */}
        <section aria-label="Danh sách giải 100M" className="hidden lg:flex flex-col">
          <div className="pb-2.5 border-b border-[var(--rule)] flex items-baseline justify-between">
            <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[var(--ink)]">
              Danh sách giải
            </h2>
            <span className="font-mono text-xs text-[var(--ink-2)]">{races.length} giải</span>
          </div>

          <div className="flex flex-col">
            {races.map((race) => {
              const selected = race.id === selectedRace.id;
              const raceIsTarget = race.id === targetRaceId;
              return (
                <button
                  key={race.id}
                  id={`race-item-${race.id}`}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedId(race.id)}
                  className={`relative w-full text-left py-4 px-3 border-b border-[var(--rule)] border-t-0 border-r-0 border-l-[3px] transition-colors cursor-pointer flex flex-col gap-1.5 ${
                    selected
                      ? 'bg-[var(--surface)] border-l-[var(--accent)]'
                      : 'border-l-transparent hover:bg-[var(--surface-tint)]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--ink-2)]">
                      {race.regionShort} · {race.dateLabel}
                    </span>
                    {raceIsTarget ? (
                      <Badge variant="primary">Mục tiêu</Badge>
                    ) : (
                      <span className="font-mono text-xs text-[var(--ink-2)]">
                        {race.badgeText}
                      </span>
                    )}
                  </div>
                  <div className="text-[15px] font-bold text-[var(--ink)]">{race.name}</div>
                  <div className="font-mono text-xs text-[var(--ink-2)] tabular-nums">
                    {race.distanceKm} km · +{race.elevationGainM.toLocaleString()}m D+ · D-
                    {race.daysCountdown}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* RIGHT: SELECTED RACE DETAIL */}
        <section aria-label="Chi tiết giải đang chọn" className="flex flex-col gap-5 min-w-0">
          {/* Photographic Banner with Bottom Scrim */}
          <div
            data-dark-surface="true"
            className="relative rounded-[10px] overflow-hidden bg-[#012D1D]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedRace.imageUrl}
              alt={`Cung đường ${selectedRace.name}`}
              className="w-full h-44 sm:h-40 object-cover block"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#04140D]/95 via-[#04140D]/68 to-[#04140D]/48"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 inset-x-0 p-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C1ECD4]">
                  {selectedRace.location} · {selectedRace.dateLabel}
                </div>
                <h2 className="mt-0.5 text-[21px] sm:text-[24px] leading-tight font-extrabold tracking-[-0.02em] text-white">
                  {selectedRace.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-[#E2F8EB] tabular-nums">
                  {selectedRace.distanceKm} km · +{selectedRace.elevationGainM.toLocaleString()}m D+ ·{' '}
                  {selectedRace.cutoffLabel}
                </p>
              </div>

              {isTarget ? (
                <span className="self-start sm:self-end shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#012D1D]/85 border border-[#C1ECD4]/50 text-[#E2F8EB] text-xs font-bold whitespace-nowrap">
                  <Check className="w-3.5 h-3.5 text-[#6EE787]" aria-hidden="true" />
                  <span>Đang là mục tiêu</span>
                </span>
              ) : (
                <Button
                  id="btn-race-set-target"
                  variant="secondary"
                  size="sm"
                  onClick={() => onSetTargetRace(selectedRace.id)}
                  className="self-start sm:self-end shrink-0"
                >
                  Đặt làm mục tiêu
                </Button>
              )}
            </div>
          </div>

          {/* Signature 2: Dot-Matrix Mountain Elevation Relief Canvas + GPX Upload */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-bold text-[var(--ink)]">
                  Biên dạng độ cao GPX · Dot-Matrix Relief
                </h3>
                {activeGpx && (
                  <span className="font-mono text-xs text-[var(--ink-2)]">
                    Đang hiển thị file: {activeGpx.filename}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={gpxInputRef}
                  type="file"
                  accept=".gpx,application/gpx+xml"
                  onChange={handleGpxFile}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => gpxInputRef.current?.click()}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tải .gpx</span>
                </Button>
              </div>
            </div>

            <DotMatrixRidgeCanvas
              profile={activeGpx?.profile ?? selectedRace.dotProfile}
              distanceKm={selectedRace.distanceKm}
              minElevM={activeGpx?.minElevM ?? selectedRace.minElevM}
              maxElevM={activeGpx?.maxElevM ?? selectedRace.maxElevM}
              highestPeakLabel={
                activeGpx
                  ? `Đỉnh GPX: ${activeGpx.maxElevM.toLocaleString()}m (thấp nhất ${activeGpx.minElevM.toLocaleString()}m)`
                  : selectedRace.highestPeakLabel
              }
              effectiveTheme={effectiveTheme}
            />
          </div>

          {/* Terrain & Weather Hairline Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-b border-[var(--rule)]">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--ink-2)]">
                Địa hình đặc trưng
              </div>
              <p className="mt-1 text-sm text-[var(--ink)] leading-relaxed m-0">
                {selectedRace.terrain}
              </p>
            </div>
            <div className="sm:border-l sm:border-[var(--rule)] sm:pl-6">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--ink-2)]">
                Thời tiết &amp; biên độ nhiệt
              </div>
              <p className="mt-1 text-sm text-[var(--ink)] leading-relaxed m-0">
                {selectedRace.weather}
              </p>
            </div>
          </div>

          {/* Manual Review Breakdown (Open Hairline Columns — Zero Nested Boxes) */}
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">
                Bóc tách Review thực tế &amp; Kết luận độ khó
              </h3>
              <span className="font-mono text-xs text-[var(--ink-2)]">
                {customReview?.sourceLine ?? selectedRace.reviewSourceLabel}
              </span>
            </div>

            <dl className="m-0 grid grid-cols-2 sm:grid-cols-4 border-y border-[var(--rule)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)]">
              <div className="py-3 pr-3">
                <dt className="text-xs text-[var(--ink-2)]">Mức độ bùn</dt>
                <dd className="m-0 mt-1 text-xs font-bold text-[var(--ink)]">
                  {customReview?.mud ?? selectedRace.reviewBreakdown.mud}
                </dd>
              </div>
              <div className="py-3 sm:px-3">
                <dt className="text-xs text-[var(--ink-2)]">Độ kỹ thuật</dt>
                <dd className="m-0 mt-1 text-xs font-bold text-[var(--ink)]">
                  {customReview?.tech ?? selectedRace.reviewBreakdown.technical}
                </dd>
              </div>
              <div className="py-3 pr-3 sm:px-3">
                <dt className="text-xs text-[var(--ink-2)]">Nhiệt độ</dt>
                <dd className="m-0 mt-1 text-xs font-bold text-[var(--ink)]">
                  {customReview?.temp ?? selectedRace.reviewBreakdown.temperature}
                </dd>
              </div>
              <div className="py-3 sm:pl-3">
                <dt className="text-xs font-semibold text-[var(--blaze)]">Điểm hay DNF</dt>
                <dd className="m-0 mt-1 text-xs font-bold text-[var(--blaze)]">
                  {customReview?.dnf ?? selectedRace.reviewBreakdown.dnfPoint}
                </dd>
              </div>
            </dl>

            {/* AI Verdict Left-Accent Strip (Matches Dashboard Warning Language) */}
            <div className="px-3.5 py-3 border-l-[3px] border-l-[var(--accent)] bg-[var(--surface-tint)]/60 rounded-r-[8px] text-sm leading-relaxed text-[var(--ink)]">
              <strong className="font-mono text-[var(--accent)] mr-1.5">
                Độ khó tổng hợp {selectedRace.verdictScore}:
              </strong>
              {selectedRace.verdict}
            </div>
          </div>
        </section>
      </div>

      {/* ================= MODAL: PASTE MANUAL REVIEW ================= */}
      <Modal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Dán text review thực tế (AI bóc tách 4 thẻ)"
      >
        <form onSubmit={handleAnalyzeReview} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[var(--ink-2)]">
              Nội dung bài review (copy từ Facebook, Reddit, blog...)
            </span>
            <textarea
              rows={4}
              required
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] p-3"
              placeholder="VD: Năm 2025 trời mưa to, đoạn CP4 Sử Pán bùn ngập mắt cá, nhiều runner DNF vì chuột rút và lạnh đêm..."
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Nguồn (Source)</span>
              <input
                type="text"
                required
                value={reviewSource}
                onChange={(e) => setReviewSource(e.target.value)}
                placeholder="VD: Vietnam Trail Runners"
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[var(--ink-2)]">Năm chạy (Year)</span>
              <input
                type="text"
                required
                value={reviewYear}
                onChange={(e) => setReviewYear(e.target.value)}
                placeholder="VD: 2025"
                className="w-full rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] font-mono text-sm text-[var(--ink)] px-3 py-2"
              />
            </label>
          </div>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            AI bóc tách Bùn · Kỹ thuật · Nhiệt độ · Điểm DNF
          </Button>
        </form>
      </Modal>
    </div>
  );
}
