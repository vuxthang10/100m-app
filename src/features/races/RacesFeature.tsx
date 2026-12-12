'use client';

import React, { useState } from 'react';
import { MessageSquarePlus } from 'lucide-react';
import { Badge, Button, Card, Modal } from '@/components/ui';
import { MockRaceItem, ViewMode } from '@/data/mockData';
import { RacesEmpty, RacesSkeleton } from './RacesStates';

interface RacesFeatureProps {
  races: MockRaceItem[];
  targetRaceId: MockRaceItem['id'];
  onSetTargetRace: (id: MockRaceItem['id']) => void;
  viewMode: ViewMode;
  onRestoreDemo: () => void;
}

function AlpineRaceBanner({ race }: { race: MockRaceItem }) {
  return (
    <div className="relative w-full h-36 lg:h-48 overflow-hidden bg-surface-container-low">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={race.imageUrl}
        alt={`Hình ảnh cung đường ${race.name}`}
        className="w-full h-36 lg:h-48 object-cover block"
      />
    </div>
  );
}

export function RacesFeature({
  races,
  targetRaceId,
  onSetTargetRace,
  viewMode,
  onRestoreDemo,
}: RacesFeatureProps) {
  const [selectedId, setSelectedId] = useState<MockRaceItem['id']>(targetRaceId);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewSource, setReviewSource] = useState('');
  const [reviewYear, setReviewYear] = useState('');
  const [customReviewInfo, setCustomReviewInfo] = useState<
    Record<string, { sourceLine: string; mud: string; tech: string; temp: string; dnf: string }>
  >({});

  if (viewMode === 'loading') return <RacesSkeleton />;
  if (viewMode === 'empty') {
    return (
      <RacesEmpty
        onOpenReviewModal={() => setReviewModalOpen(true)}
        onRestoreDemo={onRestoreDemo}
      />
    );
  }

  const selectedRace = races.find((r) => r.id === selectedId) ?? races[0];
  const isTarget = selectedRace.id === targetRaceId;
  const customReview = customReviewInfo[selectedRace.id];

  const handleAnalyzeReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setReviewModalOpen(false);
      return;
    }
    const lower = reviewText.toLowerCase();
    const mud = /(bùn|lầy|trơn|mưa)/i.test(lower) ? 'Cao (4/5)' : 'Thấp (2/5)';
    const tech = /(đá|kỹ thuật|dốc|rễ)/i.test(lower) ? 'Cao (4/5)' : 'Trung bình (3/5)';
    const temp = /(lạnh|2°c|8°c|gió)/i.test(lower) ? 'Lạnh đêm · Chênh 15°C' : 'Nóng ẩm ngày/đêm';
    const dnf = /(km|cp|champex|sử pán)/i.test(lower) ? 'Nửa sau chặng đêm (CP chính)' : 'Km 100+ (COT & mệt mỏi)';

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
    setReviewYear('');
    setReviewModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* ================= DESKTOP PAGE HEADER (races_desktop/code.html) ================= */}
      <header className="hidden lg:flex items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-display-lg text-on-surface">Races</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Phân tích GPX, thời tiết, review thực tế để đặt race làm căn cứ xếp giáo án.
          </p>
        </div>
        <Button
          id="btn-open-review-desktop"
          variant="outline"
          onClick={() => setReviewModalOpen(true)}
        >
          <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
          <span>Dán review thủ công</span>
        </Button>
      </header>

      {/* ================= 12-COL SPLIT (DESKTOP) / STACKED (MOBILE) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-start">
        {/* Left: Race List (4 cols desktop / full width mobile) */}
        <section aria-label="Danh sách race mục tiêu" className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md lg:text-title-lg text-on-surface">
            <span className="hidden lg:inline">Các race mục tiêu</span>
            <span className="lg:hidden">Danh sách Race</span>
          </h2>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {races.map((race) => {
              const selected = race.id === selectedRace.id;
              const raceIsTarget = race.id === targetRaceId;
              return (
                <button
                  key={race.id}
                  id={`race-item-${race.id}`}
                  type="button"
                  onClick={() => setSelectedId(race.id)}
                  className={`text-left bg-surface-container-lowest rounded-md p-gutter-sm lg:p-gutter-md transition-colors duration-100 cursor-pointer flex lg:flex-col items-center lg:items-stretch justify-between gap-gutter-sm lg:gap-gutter-xs ${
                    selected
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:border-primary'
                  }`}
                >
                  {/* Desktop top row */}
                  <div className="hidden lg:flex items-center justify-between">
                    <span
                      className={`font-label text-label-sm ${
                        raceIsTarget ? 'text-primary font-semibold' : 'text-on-surface-variant'
                      }`}
                    >
                      {raceIsTarget ? 'Mục tiêu Dashboard' : race.regionShort}
                    </span>
                    <Badge variant={raceIsTarget ? 'primary' : 'neutral'}>
                      {race.badgeText}
                    </Badge>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <span className="font-headline text-title-md text-on-surface">
                      {race.name}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {race.distanceKm} km · +{race.elevationGainM.toLocaleString()}m D+
                      <span className="lg:hidden"> · {race.dateLabel}</span>
                    </span>
                  </div>

                  {/* Mobile right pill */}
                  <div className="lg:hidden shrink-0">
                    {raceIsTarget ? (
                      <Badge variant="primary">Mục tiêu</Badge>
                    ) : (
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Xem chi tiết
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Selected Race Detail (8 cols desktop) */}
        <section aria-label="Trang chi tiết race" className="lg:col-span-8 flex flex-col gap-gutter-md">
          <Card variant="elevated" padding="none" className="overflow-hidden flex flex-col">
            <AlpineRaceBanner race={selectedRace} />

            <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md">
              {/* Race Title + Set Target CTA */}
              <div className="flex items-start justify-between gap-gutter-sm lg:gap-gutter-md">
                <div>
                  <h2 className="font-headline text-title-lg lg:text-headline-md text-on-surface">
                    {selectedRace.name}
                  </h2>
                  <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums mt-0.5">
                    {selectedRace.location} ·{' '}
                    <span className="hidden lg:inline">
                      {selectedRace.distanceKm} km · +{selectedRace.elevationGainM.toLocaleString()}m D+ ·{' '}
                    </span>
                    {selectedRace.cutoffLabel}
                  </p>
                </div>
                <Button
                  id="btn-race-set-target"
                  variant={isTarget ? 'primary' : 'tonal'}
                  size="sm"
                  onClick={() => onSetTargetRace(selectedRace.id)}
                  className="lg:px-gutter-md lg:py-gutter-sm shrink-0"
                >
                  {isTarget ? 'Đang là mục tiêu' : 'Đặt làm mục tiêu'}
                </Button>
              </div>

              {/* GPX & Elevation Profile */}
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface">
                    GPX &amp; Elevation Profile
                  </span>
                  <span className="font-mono text-mono-sm text-secondary tabular-nums">
                    <span className="hidden lg:inline">{selectedRace.highestPeakLabel}</span>
                    <span className="lg:hidden">{selectedRace.highestPeakShort}</span>
                  </span>
                </div>
                <svg
                  viewBox="0 0 600 110"
                  className="w-full h-20 lg:h-28 bg-surface-container-low rounded p-gutter-xs lg:p-gutter-sm"
                  aria-label="Biểu đồ độ cao GPX"
                >
                  <path d={selectedRace.elevationAreaPath} fill="#FFDBD1" />
                  <path
                    d={selectedRace.elevationPath}
                    fill="none"
                    stroke="#A73918"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              {/* Terrain & Weather */}
              <div className="grid grid-cols-2 gap-gutter-sm lg:gap-gutter-md">
                <div className="bg-surface-container-low rounded p-gutter-sm lg:p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Địa hình
                  </span>
                  <p className="font-body text-body-md text-on-surface font-medium">
                    <span className="hidden lg:inline">{selectedRace.terrainDesktop}</span>
                    <span className="lg:hidden">{selectedRace.terrainMobile}</span>
                  </p>
                </div>
                <div className="bg-surface-container-low rounded p-gutter-sm lg:p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    <span className="hidden lg:inline">Thời tiết</span>
                    <span className="lg:hidden">Thời tiết dự kiến</span>
                  </span>
                  <p className="font-body text-body-md text-on-surface font-medium">
                    <span className="hidden lg:inline">{selectedRace.weatherDesktop}</span>
                    <span className="lg:hidden">{selectedRace.weatherMobile}</span>
                  </p>
                </div>
              </div>

              {/* Desktop inline AI Review Breakdown (inside Race Detail card per races_desktop/code.html) */}
              <div className="hidden lg:flex border-t border-outline-variant pt-gutter-md flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    Phân tích Review &amp; Kết luận độ khó
                  </h3>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {customReview?.sourceLine ?? selectedRace.reviewSourceLabel}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-gutter-sm">
                  <div className="border border-outline-variant rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Bùn lầy
                    </span>
                    <span className="font-label text-label-md text-on-surface">
                      {customReview?.mud ?? selectedRace.reviewBreakdown.mud.valueDesktop}
                    </span>
                  </div>
                  <div className="border border-outline-variant rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Độ kỹ thuật
                    </span>
                    <span className="font-label text-label-md text-on-surface">
                      {customReview?.tech ?? selectedRace.reviewBreakdown.technical.valueDesktop}
                    </span>
                  </div>
                  <div className="border border-outline-variant rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Nhiệt độ
                    </span>
                    <span className="font-label text-label-md text-on-surface">
                      {customReview?.temp ?? selectedRace.reviewBreakdown.temperature.valueDesktop}
                    </span>
                  </div>
                  <div className="border border-outline-variant rounded p-gutter-sm bg-warning-container/40">
                    <span className="font-label text-label-sm text-on-warning-container block">
                      Điểm hay DNF
                    </span>
                    <span className="font-label text-label-md text-on-warning-container">
                      {customReview?.dnf ?? selectedRace.reviewBreakdown.dnfPoint.valueDesktop}
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-md text-on-surface bg-surface-container-low rounded p-gutter-sm">
                  <strong>Kết luận (Độ khó {selectedRace.verdictScore}):</strong>{' '}
                  {selectedRace.verdictDesktop}
                </p>
              </div>
            </div>
          </Card>

          {/* Mobile Separate Review Card (matches races_mobile/code.html) */}
          <Card variant="elevated" padding="md" className="flex lg:hidden flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-on-surface">Phân tích Review</h3>
              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="text-primary font-label text-label-md cursor-pointer"
              >
                + Dán review mới
              </button>
            </div>
            <p className="font-label text-label-sm text-on-surface-variant">
              {customReview?.sourceLine ?? selectedRace.reviewSourceLabel}
            </p>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Bùn lầy
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {customReview?.mud ?? selectedRace.reviewBreakdown.mud.valueMobile}
                </span>
              </div>
              <div className="border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Độ kỹ thuật
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {customReview?.tech ?? selectedRace.reviewBreakdown.technical.valueMobile}
                </span>
              </div>
              <div className="border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant block">
                  Nhiệt độ
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {customReview?.temp ?? selectedRace.reviewBreakdown.temperature.valueMobile}
                </span>
              </div>
              <div className="border border-outline-variant rounded p-gutter-sm bg-warning-container/40">
                <span className="font-label text-label-sm text-on-warning-container block">
                  Điểm hay DNF
                </span>
                <span className="font-label text-label-md text-on-warning-container">
                  {customReview?.dnf ?? selectedRace.reviewBreakdown.dnfPoint.valueMobile}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-low rounded p-gutter-sm">
              <span className="font-label text-label-sm text-primary block mb-gutter-xs">
                Kết luận độ khó ({selectedRace.verdictScore})
              </span>
              <p className="font-body text-body-md text-on-surface text-pretty">
                {selectedRace.verdictMobile}
              </p>
            </div>
          </Card>
        </section>
      </div>

      {/* Modal: Paste Race Review */}
      <Modal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Dán text review thủ công"
      >
        <form onSubmit={handleAnalyzeReview} className="flex flex-col gap-gutter-md">
          <textarea
            rows={4}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-low text-body-md text-on-surface p-gutter-sm focus:outline-none focus:border-primary"
            placeholder="Dán bài review từ blog, Reddit hoặc Facebook group..."
          />
          <div className="grid grid-cols-2 gap-gutter-sm">
            <input
              type="text"
              value={reviewSource}
              onChange={(e) => setReviewSource(e.target.value)}
              placeholder="Nguồn (vd: iRunFar)"
              className="rounded border border-outline-variant bg-surface-container-low text-body-md px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              value={reviewYear}
              onChange={(e) => setReviewYear(e.target.value)}
              placeholder="Năm (vd: 2025)"
              className="rounded border border-outline-variant bg-surface-container-low text-body-md px-gutter-sm py-gutter-xs focus:outline-none focus:border-primary"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" fullWidth>
            AI tách Bùn · Kỹ thuật · Nhiệt độ · Điểm DNF
          </Button>
        </form>
      </Modal>
    </div>
  );
}
