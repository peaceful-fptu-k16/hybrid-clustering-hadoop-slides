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
    step: 'PHẦN 1–3',
    title: 'Động lực & Lý thuyết',
    desc: 'Vì sao RDBMS nghẽn và điểm yếu khi chạy riêng k-means hoặc Hierarchical.',
    accent: 'text-orange-700 bg-orange-100 border-orange-300',
  },
  {
    icon: DatabaseZap,
    step: 'PHẦN 4–6',
    title: 'Dữ liệu & Pipeline Lai',
    desc: 'Bóc tách bản ghi khí tượng NCDC 1907, MapReduce & quy trình lai 6 bước.',
    accent: 'text-sky-700 bg-sky-100 border-sky-300',
  },
  {
    icon: Cpu,
    step: 'PHẦN 7–9',
    title: 'Kiểm toán & Hiện đại hóa',
    desc: 'Giải mã phép hợp 12 tháng (~100 KB), 3 lỗi Table 2 & hướng nâng cấp Spark.',
    accent: 'text-emerald-700 bg-emerald-100 border-emerald-300',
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
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-5 pt-6 text-[#0F172A]">
      <AmbientBackdrop theme="ember" />

      {/* Top 2.5D Editorial Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-10 w-auto object-contain" />
          <div className="h-8 w-px bg-slate-300" />
          <div>
            <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-widest text-orange-600">
              {PROJECT_META.school}
            </div>
            <div className="text-[13px] font-bold text-slate-700">{PROJECT_META.degree}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="keycap-3d inline-flex items-center gap-1.5 rounded-full border border-sky-300 border-b-sky-500 bg-white px-3.5 py-1.5 font-mono text-[11px] font-extrabold text-sky-800">
            <Cpu className="h-3.5 w-3.5 text-sky-600" />
            <span>BDMA · Vol. 2, No. 4 (2019)</span>
          </span>
          <span className="keycap-3d inline-flex items-center gap-1.5 rounded-full border border-slate-300 border-b-slate-400 bg-white px-3.5 py-1.5 font-mono text-[11px] font-extrabold text-slate-800">
            <Calendar className="h-3.5 w-3.5 text-orange-600" />
            <span>{PROJECT_META.locationYear}</span>
          </span>
        </div>
      </header>

      {/* Main Split Hero */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-7 py-2">
        {/* Left Headline + 3-Part Visual Roadmap (7 cols) */}
        <div className="col-span-7 flex flex-col justify-center">
          <Reveal delay={0.04}>
            <div className="keycap-3d mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-orange-300 border-b-orange-500 bg-orange-50 px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-orange-800">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              <span>Phân tích &amp; Phản biện Học thuật · Khung 9 Phần</span>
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
            <div className="surface-card mt-3.5 flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <BookOpenCheck className="h-5 w-5 shrink-0 text-sky-600" />
                <div className="min-w-0 text-[12.5px] text-slate-600">
                  <span className="font-extrabold text-slate-900">{PROJECT_META.paperAuthors}</span>
                  <span className="mx-1.5 text-slate-400">·</span>
                  <span>Trang 240–247</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-extrabold">
                <span className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-sky-800">
                  <AnimatedNumber value={14} /> Slides
                </span>
                <span className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-orange-800">
                  <AnimatedNumber value={PROJECT_META.referencesCount} /> Tài liệu
                </span>
              </div>
            </div>
          </Reveal>

          {/* 3-Step Visual Story Roadmap */}
          <SpotlightCard accent="slate" className="mt-3.5 p-4" delay={0.22} maxTilt={2.5}>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-800">
                Lộ trình Giải mã Bài báo (3 Chặng Trực quan)
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-600">
                Bản gốc + Kiểm chứng độc lập
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {SCOPE_TILES.map((t) => {
                const Icon = t.icon;
                return (
                  <div
                    key={t.step}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 border-b-[3px] border-b-slate-300 bg-white px-3 py-2.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] font-extrabold ${t.accent}`}>
                        {t.step}
                      </span>
                      <Icon className="h-4 w-4 text-slate-600" />
                    </div>
                    <div className="mt-2 font-display text-[13.5px] font-extrabold text-slate-900">
                      {t.title}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-600">{t.desc}</div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>

        {/* Right 3D Isometric Architecture Platform (5 cols) */}
        <div className="col-span-5 flex h-full flex-col items-center justify-center">
          <div className="sim-stage-frame flex w-[472px] flex-col overflow-hidden p-1.5">
            <div className="h-[434px] w-full overflow-hidden rounded-xl bg-[#F8FAFF]">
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
            <div className="mt-1.5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-100/90 px-3 py-1">
              <span className="font-mono text-[10.5px] font-bold text-slate-600">
                Mô hình 3D: NCDC 1907 → Hadoop Lai hóa → 12 Cụm
              </span>
              <button
                type="button"
                onClick={() => {
                  playerRef.current?.seekTo(0);
                  playerRef.current?.play();
                }}
                title="Phát lại minh họa (1 lần)"
                className="keycap-3d inline-flex items-center gap-1 rounded-lg border border-slate-300 border-b-slate-400 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-slate-800 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3 text-sky-600" />
                <span>Phát lại</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer HUD (Zero Presenter Names) */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-300/75 pt-2 font-mono text-[11px] text-slate-500">
        <span className="font-bold text-slate-800">{PROJECT_META.school}</span>
        <span>DOI: {PROJECT_META.doi} • {PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
