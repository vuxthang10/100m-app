'use client';

import React, { useEffect, useRef, useState } from 'react';

interface DotMatrixRidgeCanvasProps {
  profile: number[];
  distanceKm: number;
  minElevM: number;
  maxElevM: number;
  highestPeakLabel: string;
  effectiveTheme: 'light' | 'dark';
}

function sampleElevation(profile: number[], u: number): number {
  if (profile.length === 0) return 0.3;
  const clamped = Math.max(0, Math.min(1, u));
  const idx = clamped * (profile.length - 1);
  const i = Math.floor(idx);
  const frac = idx - i;
  const a = profile[Math.min(i, profile.length - 1)];
  const b = profile[Math.min(i + 1, profile.length - 1)];
  return a + (b - a) * frac;
}

export function DotMatrixRidgeCanvas({
  profile,
  distanceKm,
  minElevM,
  maxElevM,
  highestPeakLabel,
  effectiveTheme,
}: DotMatrixRidgeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRatioRef = useRef<number>(-1);
  const visibleRef = useRef<boolean>(true);
  const [scrubReadout, setScrubReadout] = useState<string | null>(null);
  const readout = scrubReadout ?? highestPeakLabel;
  const isDark = effectiveTheme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let tick = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(260, Math.floor(rect.width));
      const cssH = 152;
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { cssW, cssH };
    };

    let dims = resize();

    // Locate summit peak index for the altitude callout
    let peakU = 0.5;
    let peakVal = -1;
    profile.forEach((v, idx) => {
      if (v > peakVal) {
        peakVal = v;
        peakU = idx / Math.max(1, profile.length - 1);
      }
    });

    const drawFrame = () => {
      const { cssW: w, cssH: h } = dims;
      ctx.clearRect(0, 0, w, h);

      const bottomPad = 24;
      const topPad = 22;
      const plotH = h - bottomPad - topPad;
      const step = w < 420 ? 9 : 10;
      const px = pointerRatioRef.current >= 0 ? pointerRatioRef.current * w : -1;

      // Subtle reference horizon grid lines
      ctx.strokeStyle = isDark ? 'rgba(154,178,164,0.14)' : 'rgba(1,45,29,0.12)';
      ctx.lineWidth = 1;
      for (const yFrac of [0.22, 0.54, 0.84]) {
        const yLine = Math.round(topPad + plotH * yFrac);
        ctx.beginPath();
        ctx.moveTo(0, yLine);
        ctx.lineTo(w, yLine);
        ctx.stroke();
      }

      for (let x = 8; x < w - 6; x += step) {
        const u = x / w;
        const elev = sampleElevation(profile, u);
        const ridgeY = h - bottomPad - elev * plotH;
        const prox = px >= 0 ? Math.max(0, 1 - Math.abs(x - px) / 68) : 0;

        for (let y = topPad; y < h - bottomPad; y += step) {
          if (y >= ridgeY) {
            const depth = 1 - (y - ridgeY) / (h - bottomPad - ridgeY + 1);
            const shimmer = reducedMotion
              ? 0
              : Math.sin(tick * 0.025 + x * 0.045 + y * 0.035) * 0.14;
            const r = Math.max(1.1, 1.35 + depth * 1.95 + prox * 1.3 + shimmer);
            const isCrest = y - ridgeY < step * 1.45;

            if (isCrest || prox > 0.42) {
              ctx.fillStyle = isDark ? '#E59A28' : '#A73918';
            } else {
              const alpha = (0.28 + depth * 0.56).toFixed(2);
              ctx.fillStyle = isDark
                ? `rgba(148, 198, 172, ${alpha})`
                : `rgba(1, 45, 29, ${alpha})`;
            }
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Summit peak callout (e.g., ▲ 2,537m)
      const peakX = Math.max(54, Math.min(w - 58, Math.round(peakU * w)));
      ctx.font = '700 12px "IBM Plex Mono", monospace';
      ctx.fillStyle = isDark ? '#E59A28' : '#A73918';
      ctx.textAlign = 'center';
      ctx.fillText(`▲ ${maxElevM.toLocaleString()}m`, peakX, 14);

      // Baseline km scale markers
      ctx.font = '600 12px "IBM Plex Mono", monospace';
      ctx.fillStyle = isDark ? '#9AB2A4' : '#3B4A41';
      ctx.textAlign = 'left';
      ctx.fillText('0 km', 8, h - 6);
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(distanceKm / 2)} km`, Math.round(w / 2), h - 6);
      ctx.textAlign = 'right';
      ctx.fillText(`${distanceKm} km`, w - 8, h - 6);

      // Pointer vertical plumb marker
      if (px >= 0) {
        const ridgeY = h - bottomPad - sampleElevation(profile, pointerRatioRef.current) * plotH;
        ctx.strokeStyle = isDark ? 'rgba(229,154,40,0.75)' : 'rgba(167,57,24,0.75)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px, topPad - 2);
        ctx.lineTo(px, h - bottomPad);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isDark ? '#E59A28' : '#A73918';
        ctx.beginPath();
        ctx.arc(px, ridgeY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!visibleRef.current) return;
      drawFrame();
      if (!reducedMotion) {
        tick += 1;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const isVis = entries[0]?.isIntersecting ?? true;
        visibleRef.current = isVis;
        if (isVis && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(loop);
        } else if (!isVis && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      dims = resize();
      drawFrame();
    };
    window.addEventListener('resize', onResize);

    const handleCustomRedraw = () => drawFrame();
    canvas.addEventListener('blazzie-redraw', handleCustomRedraw);

    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('blazzie-redraw', handleCustomRedraw);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [profile, effectiveTheme, isDark, distanceKm, maxElevM]);

  const updateReadoutAtRatio = (ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    pointerRatioRef.current = clamped;
    const km = Math.round(clamped * distanceKm);
    const elev = Math.round(minElevM + sampleElevation(profile, clamped) * (maxElevM - minElevM));
    setScrubReadout(`KM ${km} / ${distanceKm} km · Độ cao ước tính ${elev.toLocaleString()}m`);
    canvasRef.current?.dispatchEvent(new Event('blazzie-redraw'));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    updateReadoutAtRatio((e.clientX - rect.left) / rect.width);
  };

  const handlePointerLeave = () => {
    pointerRatioRef.current = -1;
    setScrubReadout(null);
    canvasRef.current?.dispatchEvent(new Event('blazzie-redraw'));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const base = pointerRatioRef.current < 0 ? 0.5 : pointerRatioRef.current;
      const next = e.key === 'ArrowRight' ? base + 0.08 : base - 0.08;
      updateReadoutAtRatio(next);
    }
  };

  return (
    <div
      ref={containerRef}
      data-dark-surface={isDark ? 'true' : undefined}
      className={`border-y border-[var(--rule)] ${
        isDark ? 'bg-[#0C1914] text-[#EDF5F0]' : 'bg-[var(--surface-tint)] text-[var(--ink)]'
      }`}
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label={`Bản đồ dot-matrix biên dạng độ cao ${distanceKm} km — rê chuột hoặc bấm mũi tên trái/phải để xem độ cao theo km`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        className="w-full h-[152px] block cursor-crosshair touch-none"
      />
      <div
        className={`px-3 py-2 border-t flex flex-wrap items-center justify-between gap-2 font-mono text-xs tabular-nums ${
          isDark
            ? 'border-white/12 text-[#A2B9AC]'
            : 'border-[var(--rule)] text-[var(--ink-2)]'
        }`}
      >
        <span className="font-semibold text-[var(--ink)]">{readout}</span>
        <span style={{ color: isDark ? '#E59A28' : '#A73918' }} className="font-semibold">
          Rê chuột / ←→ soi độ cao
        </span>
      </div>
    </div>
  );
}
