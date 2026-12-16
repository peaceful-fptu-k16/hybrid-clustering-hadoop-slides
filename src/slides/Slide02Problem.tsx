import React, { useEffect, useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  AlertTriangle,
  BarChart2,
  DatabaseZap,
  Gauge,
  GitMerge,
  HardDrive,
  Layers,
  RotateCcw,
  ScanSearch,
  ServerCrash,
  Share2,
} from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { BigDataBottleneck25D } from '../remotion/compositions/BigDataBottleneck25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const SIX_CHALLENGES = [
  { icon: DatabaseZap, label: 'Thu thập' },
  { icon: Gauge, label: 'Tốc độ' },
  { icon: HardDrive, label: 'Chất lượng' },
  { icon: ScanSearch, label: 'Outliers' },
  { icon: Share2, label: 'Chia sẻ' },
  { icon: BarChart2, label: 'Phân tích' },
];

export const Slide02Problem: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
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
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Single-Shot Simulation Stage */}
        <div className="sim-stage-frame relative overflow-hidden p-1.5">
          <div className="h-[304px] w-full">
            <Player
              ref={playerRef}
              component={BigDataBottleneck25D}
              durationInFrames={240}
              compositionWidth={1180}
              compositionHeight={335}
              fps={30}
              initiallyMuted
              loop={false}
              moveToBeginningWhenEnded={false}
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              playerRef.current?.seekTo(0);
              playerRef.current?.play();
            }}
            title="Phát lại minh họa (1 lần)"
            className="absolute right-4 top-3 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 font-mono text-[10.5px] font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3 text-sky-600" />
            <span>Phát lại</span>
          </button>
        </div>

        {/* Bottom 3-Column Light Bento Deck */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          <SpotlightCard accent="crimson" className="col-span-4 p-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-700">
                  Nghẽn Đơn Nút (Sec. 1)
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                  <ServerCrash className="h-4 w-4" />
                </div>
              </div>
              <div className="my-1 flex items-baseline gap-2">
                <span className="font-mono text-[22px] font-extrabold text-slate-900">GB → ZB</span>
                <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-700">
                  RDBMS Quá tải I/O
                </span>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-600">
                Cơ sở dữ liệu quan hệ đơn nút sụp đổ băng thông khi tốc độ và dung lượng dữ liệu bùng nổ.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="cyan" className="col-span-4 p-4" delay={0.11}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-sky-700">
                  6 Thách thức Big Data [5]
                </span>
                <Layers className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {SIX_CHALLENGES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-1.5 rounded-xl border border-sky-200/80 bg-white px-2.5 py-2 shadow-sm"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                      <span className="text-[11.5px] font-bold text-slate-800">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="ember" className="col-span-4 p-4" delay={0.17}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-orange-700">
                  Động lực Lai hóa &amp; Phản biện
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <GitMerge className="h-4 w-4" />
                </div>
              </div>
              <div className="my-1 flex items-center gap-2">
                <span className="rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-orange-700">
                  k-means + Hierarchical
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 py-1 font-mono text-[10.5px] font-bold text-amber-800">
                  <AlertTriangle className="h-3 w-3" /> Chậm 11s
                </span>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-600">
                Abstract nhấn mạnh độ phủ nhưng né tránh thời gian chạy chậm nhất (11s) và thiếu thử nghiệm scale-out.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
