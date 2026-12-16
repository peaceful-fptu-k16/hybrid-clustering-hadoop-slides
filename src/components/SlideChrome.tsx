import React from 'react';
import { SlideMeta, PROJECT_META, TEAM_MEMBERS } from '../data/deckData';
import { AmbientBackdrop, getThemePalette } from './AmbientBackdrop';

interface SlideChromeProps {
  slide: SlideMeta;
  totalSlides: number;
  children: React.ReactNode;
}

export const SlideChrome: React.FC<SlideChromeProps> = ({ slide, totalSlides, children }) => {
  const palette = getThemePalette(slide.theme);
  const activeSpeaker = TEAM_MEMBERS[slide.presenterIndex];

  return (
    <div className="obsidian-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-10 pb-5 pt-5 text-slate-100">
      <AmbientBackdrop theme={slide.theme} />

      {/* Minimal Dark Editorial Header */}
      <header className="relative z-10 flex items-center justify-between gap-6 border-b border-white/10 pb-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-md"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: palette.accent, boxShadow: `0 0 8px ${palette.accent}` }}
              />
              {slide.section}
            </span>
            <span className="font-mono text-[10.5px] font-semibold text-slate-500">
              • {activeSpeaker.name}
            </span>
          </div>
          <h1 className="font-display text-balance-vi text-[24px] font-extrabold leading-tight tracking-tight text-white">
            {slide.title}
          </h1>
          <p className="mt-0.5 text-pretty-vi text-[13px] font-medium text-slate-400">
            {slide.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="rounded-xl bg-white/95 px-2.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)] ring-1 ring-white/40">
            <img
              src="/assets/fsb-logo.png"
              alt="FSB Logo"
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="flex flex-col items-end rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Slide
            </span>
            <span className="font-mono text-[17px] font-bold leading-none text-white tabular-nums">
              {String(slide.id).padStart(2, '0')}
              <span className="text-[12px] font-normal text-slate-500">/{totalSlides}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="relative z-10 my-3.5 flex-1 overflow-hidden">{children}</main>

      {/* Sleek Telemetry Footer HUD */}
      <footer className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] font-medium text-slate-400">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeSpeaker.accent, boxShadow: `0 0 8px ${activeSpeaker.accent}` }}
          />
          <span className="font-bold text-slate-200">{activeSpeaker.name}</span>
          <span className="text-slate-600">•</span>
          <span>{PROJECT_META.school}</span>
        </div>

        {/* Minimal 14-Segment Telemetry Progress */}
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
                    ? 'rgba(148, 163, 184, 0.55)'
                    : 'rgba(148, 163, 184, 0.2)',
                  boxShadow: isCurrent ? `0 0 8px ${palette.accent}` : undefined,
                }}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-300">Kumar &amp; Singh (BDMA, 2019)</span>
          <span className="text-slate-600">•</span>
          <span>{PROJECT_META.locationYear}</span>
        </div>
      </footer>
    </div>
  );
};
