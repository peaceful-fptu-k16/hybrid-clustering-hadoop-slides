import React from 'react';
import { Player } from '@remotion/player';
import {
  AlertTriangle,
  BarChart2,
  DatabaseZap,
  Gauge,
  GitMerge,
  HardDrive,
  Layers,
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
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Top Borderless Telemetry Stage */}
        <div className="telemetry-stage-frame overflow-hidden p-1.5">
          <div className="h-[322px] w-full">
            <Player
              component={BigDataBottleneck25D}
              durationInFrames={240}
              compositionWidth={1180}
              compositionHeight={335}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Bottom 3-Column Bento Deck (Zero bullet lists) */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Card 1: RDBMS Overload */}
          <SpotlightCard accent="crimson" className="col-span-4 p-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-300">
                  Nghẽn Đơn Nút (Sec. 1)
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                  <ServerCrash className="h-4 w-4" />
                </div>
              </div>
              <div className="my-1 flex items-baseline gap-2">
                <span className="font-mono text-[22px] font-extrabold text-white">GB → ZB</span>
                <span className="rounded-md bg-rose-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-200">
                  RDBMS Quá tải I/O
                </span>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-300">
                Cơ sở dữ liệu quan hệ truyền thống sụp đổ băng thông khi tốc độ và dung lượng vượt ngưỡng nút đơn.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 2: 6 Challenges Icon Chip Grid */}
          <SpotlightCard accent="cyan" className="col-span-4 p-4" delay={0.11}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-cyan-300">
                  6 Thách thức Big Data [5]
                </span>
                <Layers className="h-4 w-4 text-cyan-300" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {SIX_CHALLENGES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                      <span className="text-[11.5px] font-bold text-slate-200">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Hybrid Motivation + Abstract Critique */}
          <SpotlightCard accent="ember" className="col-span-4 p-4" delay={0.17}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-orange-300">
                  Động lực Lai hóa &amp; Phản biện
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500/20 text-orange-300">
                  <GitMerge className="h-4 w-4" />
                </div>
              </div>
              <div className="my-1 flex items-center gap-2">
                <span className="rounded-lg border border-orange-400/35 bg-orange-500/15 px-2.5 py-1 font-mono text-[11px] font-extrabold text-orange-200">
                  k-means + Hierarchical
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2 py-1 font-mono text-[10.5px] font-bold text-amber-200">
                  <AlertTriangle className="h-3 w-3" /> Chậm 11s
                </span>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-300">
                Abstract ca ngợi hiệu quả lai nhưng né tránh thời gian chạy chậm nhất (11s) và thiếu thử nghiệm scale-out.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
