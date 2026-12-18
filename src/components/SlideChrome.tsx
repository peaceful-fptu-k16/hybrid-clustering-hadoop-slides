import React from 'react';
import { SlideMeta, PROJECT_META } from '../data/deckData';
import { AmbientBackdrop, getThemePalette } from './AmbientBackdrop';

interface SlideChromeProps {
  slide: SlideMeta;
  totalSlides: number;
  children: React.ReactNode;
}

export const SlideChrome: React.FC<SlideChromeProps> = ({ slide, totalSlides, children }) => {
  const palette = getThemePalette(slide.theme);

  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-7 pb-3 pt-3.5 text-[#0F172A]">
      <AmbientBackdrop theme={slide.theme} />

      {/* Compact 2-Row Executive Header — Reclaims +48px vertical & +24px horizontal space */}
      <header className="relative z-10 flex items-center justify-between gap-4 border-b border-slate-300/75 pb-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-slate-800 shadow-sm">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette.accent }} />
              {slide.section}
            </span>
            <h1 className="truncate font-display text-[22px] font-extrabold leading-tight tracking-tight text-[#0F172A]">
              {slide.title}
            </h1>
          </div>
          <p className="mt-0.5 truncate text-[12.5px] font-medium text-slate-600">{slide.subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-8 w-auto object-contain" />
          <div className="flex items-baseline gap-0.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono shadow-sm">
            <span className="text-[16px] font-extrabold leading-none text-[#0F172A] tabular-nums">
              {String(slide.id).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-semibold text-slate-400">/{totalSlides}</span>
          </div>
        </div>
      </header>

      {/* Expanded Main Content Body (~1224 x 600px live workspace) */}
      <main className="relative z-10 my-2.5 flex-1 overflow-hidden">{children}</main>

      {/* Sleek Compact Footer (Zero Presenter Names) */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-900/10 pt-1.5 text-[11px] font-medium text-slate-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette.accent }} />
          <span className="font-bold text-slate-800">{PROJECT_META.school}</span>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalSlides }).map((_, idx) => {
            const isCurrent = idx + 1 === slide.id;
            const isPast = idx + 1 < slide.id;
            return (
              <span
                key={idx}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: isCurrent ? 18 : 6,
                  backgroundColor: isCurrent
                    ? palette.accent
                    : isPast
                    ? 'rgba(15, 23, 42, 0.32)'
                    : 'rgba(15, 23, 42, 0.12)',
                }}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Kumar &amp; Singh (BDMA, 2019)</span>
          <span className="text-slate-300">•</span>
          <span>{PROJECT_META.locationYear}</span>
        </div>
      </footer>
    </div>
  );
};
