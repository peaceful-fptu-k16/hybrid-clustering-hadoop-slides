import React, { useEffect, useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { BookOpenCheck, Calendar, CheckCircle2, Cpu, ShieldAlert } from 'lucide-react';
import { PROJECT_META } from '../data/deckData';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { Reveal } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { CoverHadoopHero25D } from '../remotion/compositions/CoverHadoopHero25D';

interface SlideProps {
  isPlaying: boolean;
}

const REPORT_PILLARS = [
  {
    lead: 'Đề xuất của bài báo:',
    body: 'Kết hợp tốc độ tuyến tính của k-means với phân cụm phân cấp Hierarchical trên Hadoop MapReduce nhằm gom nhóm dữ liệu khí tượng bề mặt NCDC 1907 và rút nhiệt độ cực đại.',
  },
  {
    lead: 'Giải phẫu dữ liệu & mã nguồn:',
    body: 'Kiểm toán độc lập 30 thuộc tính Table 1, đối chứng ảnh chụp thật Fig. 4 và chứng minh phép hợp HashMap gộp 444 + 735 − 84 = 1.095 bản ghi (~100 KB) của đủ 12 tháng.',
  },
  {
    lead: 'Phản biện 4 nhóm lỗ hổng cốt lõi:',
    body: 'Chỉ rõ sai sót về kiến trúc Hadoop (Java BufferedReader phá vỡ InputSplit, thiếu Key-Value), độ phức tạp O(N³) & Hybrid Logic, sai thước đo học không giám sát và thiếu kiểm thử Scalability.',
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
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-8 pb-3.5 pt-4 text-[#0F172A]">
      <AmbientBackdrop theme="ember" />

      {/* Clean Compact Header (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-300/75 pb-2.5">
        <div className="flex items-center gap-3.5">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-9 w-auto object-contain" />
          <div className="h-7 w-px bg-slate-300" />
          <div>
            <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-widest text-orange-600">
              {PROJECT_META.school}
            </div>
            <div className="text-[13px] font-bold text-slate-700">{PROJECT_META.degree}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-[11px] font-bold text-slate-700">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-sky-800 shadow-sm">
            <Cpu className="h-3.5 w-3.5 text-sky-600" />
            <span>Big Data Mining &amp; Analytics · Vol. 2, No. 4 (2019)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700 shadow-sm">
            <Calendar className="h-3.5 w-3.5 text-orange-600" />
            <span>{PROJECT_META.locationYear}</span>
          </span>
        </div>
      </header>

      {/* Main Edge-to-Edge Split Hero */}
      <div className="relative z-10 my-2.5 grid flex-1 grid-cols-12 items-stretch gap-6">
        {/* Left Academic Overview (7 cols) — Full Height, Crisp 13.5px Typography */}
        <div className="col-span-7 flex flex-col justify-between gap-3.5 py-1">
          <Reveal delay={0.04}>
            <h1 className="font-display text-balance-vi text-[34px] font-extrabold leading-[1.16] tracking-tight text-gradient-editorial">
              {PROJECT_META.paperTitle}
            </h1>
            <p className="mt-2 text-pretty-vi text-[15.5px] font-semibold leading-snug text-slate-600">
              {PROJECT_META.paperTitleVi}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-cyan flex items-center justify-between gap-4 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <div className="text-[13px] leading-snug text-slate-700">
                  <div>
                    <strong className="text-slate-900">Tác giả:</strong> {PROJECT_META.paperAuthors}
                  </div>
                  <div className="mt-0.5">
                    <strong className="text-slate-900">Xuất bản:</strong> {PROJECT_META.journal}
                  </div>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-lg border border-sky-200 bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-sky-800">
                DOI: {PROJECT_META.doi}
              </span>
            </div>
          </Reveal>

          <SpotlightCard accent="slate" className="flex-1 p-5" delay={0.15}>
            <div className="flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] font-extrabold uppercase tracking-wider text-slate-800">
                  <ShieldAlert className="h-4 w-4 text-orange-600" />
                  <span>Trọng tâm Phân tích &amp; Phản biện Báo cáo</span>
                </span>
                <span className="font-mono text-[11px] font-bold text-slate-500">Khung 9 phần học thuật</span>
              </div>

              <div className="flex flex-1 flex-col justify-around gap-3">
                {REPORT_PILLARS.map((p) => (
                  <div key={p.lead} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <p className="text-pretty-vi">
                      <strong className="text-slate-900">{p.lead}</strong> {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right Full-Height 3D Isometric Hadoop Cluster (5 cols) */}
        <div className="col-span-5 flex items-center justify-center">
          <div className="sim-stage-frame aspect-square h-full max-h-[552px] w-full overflow-hidden p-1.5">
            <div className="h-full w-full overflow-hidden rounded-xl bg-[#F8FAFD]">
              <Player
                ref={playerRef}
                component={CoverHadoopHero25D}
                durationInFrames={180}
                compositionWidth={640}
                compositionHeight={640}
                fps={30}
                initiallyMuted
                loop
                autoPlay={isPlaying}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer HUD (Zero Presenter Names) */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-300/75 pt-1.5 font-mono text-[11px] text-slate-500">
        <span className="font-bold text-slate-800">{PROJECT_META.school}</span>
        <span>Big Data Mining &amp; Analytics (2019) · {PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
