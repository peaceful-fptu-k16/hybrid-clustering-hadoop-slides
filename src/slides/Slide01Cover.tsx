import React, { useEffect, useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { BookOpenCheck, Calendar, Cpu, DatabaseZap, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { PROJECT_META } from '../data/deckData';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { AnimatedNumber, Reveal } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { CoverHadoopHero25D } from '../remotion/compositions/CoverHadoopHero25D';

interface SlideProps {
  isPlaying: boolean;
}

const SCOPE_TILES = [
  {
    icon: Layers,
    tag: 'Cấu trúc 9 Phần',
    title: 'Phân tích Hệ thống',
    desc: 'Motivation, Related Works, Theory, Data, System, Methodology → Conclusion.',
    accent: 'text-orange-600 bg-orange-50',
  },
  {
    icon: DatabaseZap,
    tag: 'Kiểm toán Định lượng',
    title: 'Bóc tách NCDC 1907',
    desc: 'Giải mã từng byte bản ghi gốc, Table 1, Fig. 3↔4 và 3 lỗi Table 2.',
    accent: 'text-sky-600 bg-sky-50',
  },
  {
    icon: Cpu,
    tag: 'Hiện đại hóa',
    title: 'Lộ trình Spark MLlib',
    desc: 'Đối chứng Bisecting k-means, BIRCH & đề xuất chuẩn đánh giá nội tại.',
    accent: 'text-emerald-600 bg-emerald-50',
  },
];

export const Slide01Cover: React.FC<SlideProps> = ({ isPlaying }) => {
  const playerRef = useRef<PlayerRef>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      if (isPlaying) {
        playerRef.current?.play();
      } else {
        playerRef.current?.pause();
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [isPlaying]);

  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-6 pt-7 text-[#0F172A]">
      <AmbientBackdrop theme="ember" />

      {/* Top Editorial Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-10 w-auto object-contain" />
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-orange-600">
              {PROJECT_META.school}
            </div>
            <div className="text-[13px] font-semibold text-slate-700">{PROJECT_META.degree}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50/90 px-3.5 py-1.5 font-mono text-[11px] font-bold text-sky-700">
            <Cpu className="h-3.5 w-3.5" />
            <span>BDMA · Vol. 2, No. 4 (2019)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-700 shadow-sm">
            <Calendar className="h-3.5 w-3.5 text-orange-600" />
            <span>{PROJECT_META.locationYear}</span>
          </span>
        </div>
      </header>

      {/* Main Split Hero */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-7 py-2">
        {/* Left Editorial Headline + Academic Scope Bento (7 cols) */}
        <div className="col-span-7 flex flex-col justify-center">
          <Reveal delay={0.04}>
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-orange-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Phân tích &amp; Phản biện Bài báo Khoa học</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display text-balance-vi text-[33px] font-extrabold leading-[1.15] tracking-tight text-gradient-editorial">
              {PROJECT_META.paperTitle}
            </h1>
            <p className="mt-2 text-pretty-vi text-[14.5px] font-semibold text-slate-600">
              {PROJECT_META.paperTitleVi}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-sm">
              <div className="flex min-w-0 items-center gap-2.5">
                <BookOpenCheck className="h-5 w-5 shrink-0 text-sky-600" />
                <div className="min-w-0 text-[12.5px] text-slate-600">
                  <span className="font-bold text-slate-900">{PROJECT_META.paperAuthors}</span>
                  <span className="mx-1.5 text-slate-400">·</span>
                  <span>tr. 240–247</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-bold">
                <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-sky-700 ring-1 ring-sky-200">
                  <AnimatedNumber value={14} /> Slides
                </span>
                <span className="rounded-lg bg-orange-50 px-2.5 py-1 text-orange-700 ring-1 ring-orange-200">
                  <AnimatedNumber value={PROJECT_META.referencesCount} /> Refs
                </span>
              </div>
            </div>
          </Reveal>

          <SpotlightCard accent="slate" className="mt-4 p-4" delay={0.22} maxTilt={2}>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Trọng tâm Chuyên đề Nghiên cứu
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] font-bold text-slate-600">
                9 Phần · 25 Refs · NCDC 1907
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {SCOPE_TILES.map((t) => {
                const Icon = t.icon;
                return (
                  <div
                    key={t.tag}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/75 px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-slate-500">{t.tag}</span>
                      <div className={`flex h-6 w-6 items-center justify-center rounded-md ${t.accent}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                    </div>
                    <div className="mt-1.5 font-display text-[13.5px] font-extrabold text-slate-900">
                      {t.title}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-600">{t.desc}</div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>

        {/* Right Single-Shot Remotion Stage + Non-overlapping Replay Bar (5 cols) */}
        <div className="col-span-5 flex h-full flex-col items-center justify-center gap-2">
          <div className="sim-stage-frame flex w-[472px] flex-col overflow-hidden p-1.5">
            <div className="h-[436px] w-full overflow-hidden rounded-xl bg-white">
              <Player
                ref={playerRef}
                component={CoverHadoopHero25D}
                durationInFrames={240}
                compositionWidth={640}
                compositionHeight={640}
                fps={30}
                initiallyMuted
                loop={false}
                moveToBeginningWhenEnded={false}
                autoPlay={isPlaying}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-1">
              <span className="font-mono text-[10.5px] font-semibold text-slate-500">
                Kiến trúc Lai hóa MapReduce (Chạy 1 lần)
              </span>
              <button
                type="button"
                onClick={() => {
                  playerRef.current?.seekTo(0);
                  playerRef.current?.play();
                }}
                title="Phát lại minh họa (1 lần)"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-700 shadow-sm transition hover:bg-slate-100"
              >
                <RotateCcw className="h-3 w-3 text-sky-600" />
                <span>Phát lại</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer HUD (Zero Presenter Names) */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-900/10 pt-2 font-mono text-[11px] text-slate-500">
        <span className="font-semibold text-slate-700">{PROJECT_META.school}</span>
        <span>DOI: {PROJECT_META.doi} • {PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
