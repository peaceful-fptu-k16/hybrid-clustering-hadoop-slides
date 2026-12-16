import React from 'react';
import { Player } from '@remotion/player';
import { motion } from 'framer-motion';
import { Clock, DatabaseZap, HardDrive, SearchCheck } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { MonthUnionHashMap25D } from '../remotion/compositions/MonthUnionHashMap25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

export const Slide11ResultUnionTime: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3.5">
        {/* Top Union Telemetry */}
        <div className="telemetry-stage-frame overflow-hidden p-1.5">
          <div className="h-[312px] w-full">
            <Player
              component={MonthUnionHashMap25D}
              durationInFrames={300}
              compositionWidth={1180}
              compositionHeight={335}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Bottom 5/7 Split */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Bottom Left: Runtime Bar Race */}
          <SpotlightCard accent="cyan" className="col-span-5 p-4" delay={0.08}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                <Clock className="h-4 w-4" />
                <span>Thời gian Chạy · Fig. 8</span>
              </div>
              <span className="rounded-md bg-orange-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-orange-300">
                11s &lt; 5s + 9s
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {BENCHMARK_METRICS.map((m, idx) => (
                <div key={m.algorithm} className="flex items-center gap-3 text-[12px]">
                  <span className="w-28 shrink-0 font-bold text-slate-200">{m.algorithm}</span>
                  <div className="h-5 flex-1 overflow-hidden rounded-full border border-white/10 bg-[#050914]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.timeSec / 12) * 100}%` }}
                      transition={{ duration: 0.75, delay: 0.12 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full items-center justify-end rounded-full pr-2 font-mono text-[11px] font-extrabold text-slate-950"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.timeSec}s
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Bottom Right: Proof-of-Scale Equation Tiles */}
          <SpotlightCard accent="ember" className="col-span-7 p-4" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-orange-300">
                  <SearchCheck className="h-4 w-4" />
                  <span>Bằng chứng Quy mô Từ Figs 9–11 (Không phải Big Data)</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-200">
                  <HardDrive className="h-3.5 w-3.5" /> ~100 KB
                </span>
              </div>

              <div className="my-2 grid grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-cyan-400/25 bg-[#060B18] px-3 py-2 text-center">
                  <div className="font-mono text-[10px] font-bold text-cyan-300">k-means (5T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-white">
                    <AnimatedNumber value={444} />
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-400/25 bg-[#060B18] px-3 py-2 text-center">
                  <div className="font-mono text-[10px] font-bold text-emerald-300">Hier. (8T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-white">
                    + <AnimatedNumber value={735} />
                  </div>
                </div>
                <div className="rounded-xl border border-amber-400/25 bg-[#060B18] px-3 py-2 text-center">
                  <div className="font-mono text-[10px] font-bold text-amber-300">Trùng T02-1907</div>
                  <div className="font-mono text-[18px] font-extrabold text-amber-300">− 84</div>
                </div>
                <div className="rounded-xl border border-orange-400/45 bg-orange-500/15 px-3 py-2 text-center">
                  <div className="font-mono text-[10px] font-bold text-orange-200">Hybrid (12T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-white">
                    <AnimatedNumber value={1095} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[12px] text-slate-200">
                <DatabaseZap className="h-4 w-4 shrink-0 text-orange-400" />
                <span>
                  Năm 1907 có 365 ngày × 3 lần đo = <strong>1.095 bản ghi</strong> — cụm thực chất là phân nhóm theo tháng và khử trùng bằng HashMap.
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
