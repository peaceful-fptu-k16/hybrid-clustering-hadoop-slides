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
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-10 pb-4 pt-5 text-[#0F172A]">
      <AmbientBackdrop theme={slide.theme} />

      {/* Clean Light Editorial 2.5D Header (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between gap-6 border-b border-slate-300/75 pb-2.5">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="keycap-3d inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 border-b-slate-400 bg-white px-3 py-0.5 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-slate-800">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: palette.accent }}
              />
              {slide.section}
            </span>
          </div>
          <h1 className="font-display text-balance-vi text-[24px] font-extrabold leading-tight tracking-tight text-[#0F172A]">
            {slide.title}
          </h1>
          <p className="mt-0.5 text-pretty-vi text-[13px] font-medium text-slate-600">
            {slide.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3.5">
          <img
            src="/assets/fsb-logo.png"
            alt="FSB Logo"
            className="h-9 w-auto object-contain"
          />
          <div className="keycap-3d flex flex-col items-end rounded-xl border border-slate-300 border-b-slate-400 bg-white px-3 py-1.5">
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Slide
            </span>
            <span className="font-mono text-[17px] font-bold leading-none text-[#0F172A] tabular-nums">
              {String(slide.id).padStart(2, '0')}
              <span className="text-[12px] font-normal text-slate-400">/{totalSlides}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="relative z-10 my-3 flex-1 overflow-hidden">{children}</main>

      {/* Clean Light Footer (Zero Presenter Names) */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-900/10 pt-2 text-[11px] font-medium text-slate-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette.accent }} />
          <span className="font-bold text-slate-800">{PROJECT_META.school}</span>
        </div>

        {/* 14-Segment Progress Indicator */}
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
