import React from 'react';
import { Player } from '@remotion/player';
import { BookOpenCheck, Calendar, Cpu, Layers, Sparkles, Users } from 'lucide-react';
import { PROJECT_META, TEAM_MEMBERS } from '../data/deckData';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { AnimatedNumber, Reveal } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { CoverHadoopHero25D } from '../remotion/compositions/CoverHadoopHero25D';

interface SlideProps {
  isPlaying: boolean;
}

export const Slide01Cover: React.FC<SlideProps> = ({ isPlaying }) => {
  return (
    <div className="obsidian-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-6 pt-7 text-slate-100">
      <AmbientBackdrop theme="ember" />

      {/* Top Editorial Bar */}
      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-white/95 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/50">
            <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-9 w-auto object-contain" />
          </div>
          <div className="h-8 w-px bg-white/15" />
          <div>
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-orange-400">
              {PROJECT_META.school}
            </div>
            <div className="text-[13px] font-semibold text-slate-200">{PROJECT_META.degree}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-[11px] font-bold text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            <span>BDMA · Vol. 2, No. 4 (2019)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-200 backdrop-blur-md">
            <Calendar className="h-3.5 w-3.5 text-orange-400" />
            <span>{PROJECT_META.locationYear}</span>
          </span>
        </div>
      </header>

      {/* Main Split Hero */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-7 py-2">
        {/* Left Hero Typography + Presenter Dock (7 cols) */}
        <div className="col-span-7 flex flex-col justify-center">
          <Reveal delay={0.04}>
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Phân tích &amp; Phản biện Bài báo · Khung 9 Phần</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display text-balance-vi text-[34px] font-extrabold leading-[1.14] tracking-tight text-gradient-hero">
              {PROJECT_META.paperTitle}
            </h1>
            <p className="mt-2 text-pretty-vi text-[14.5px] font-medium text-slate-300">
              {PROJECT_META.paperTitleVi}
            </p>
          </Reveal>

          {/* Compact Paper Citation + Stat Chips */}
          <Reveal delay={0.16}>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2.5">
                <BookOpenCheck className="h-5 w-5 shrink-0 text-cyan-400" />
                <div className="min-w-0 text-[12.5px] text-slate-300">
                  <span className="font-bold text-white">{PROJECT_META.paperAuthors}</span>
                  <span className="mx-1.5 text-slate-500">·</span>
                  <span>tr. 240–247</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-bold">
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 text-cyan-300">
                  <AnimatedNumber value={14} /> Slides
                </span>
                <span className="rounded-lg bg-orange-500/15 px-2.5 py-1 text-orange-300">
                  <AnimatedNumber value={PROJECT_META.referencesCount} /> Refs
                </span>
              </div>
            </div>
          </Reveal>

          {/* 3-Member Equal Presenter Dock */}
          <SpotlightCard accent="slate" className="mt-4 p-4" delay={0.22} maxTilt={2.2}>
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
                <Users className="h-4 w-4 text-orange-400" />
                <span>Nhóm Thực hiện &amp; Trình bày</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-400">
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                <span>9 Phần Học thuật</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {TEAM_MEMBERS.map((m) => (
                <div
                  key={m.name}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070D1D]/80 px-3 py-2.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold text-slate-950"
                      style={{ backgroundColor: m.accent }}
                    >
                      {m.tag}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slate-400">{m.badge}</span>
                  </div>
                  <div className="mt-2 font-display text-[13.5px] font-extrabold text-white">
                    {m.name}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-400">{m.role}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Right Borderless Remotion Holographic Telemetry (5 cols) */}
        <div className="col-span-5 flex h-full items-center justify-center">
          <div className="telemetry-stage-frame relative flex h-[476px] w-[476px] items-center justify-center overflow-hidden p-1.5">
            <Player
              component={CoverHadoopHero25D}
              durationInFrames={240}
              compositionWidth={640}
              compositionHeight={640}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      </div>

      {/* Footer HUD */}
      <footer className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
        <span className="font-semibold text-slate-300">{PROJECT_META.school}</span>
        <span>DOI: {PROJECT_META.doi} • {PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
