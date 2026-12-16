import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DatabaseZap, HardDrive, SearchCheck } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { MonthUnionHashMap25D } from '../remotion/compositions/MonthUnionHashMap25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const UNION_STEPS: SimStep[] = [
  { id: 'f9', label: '1. Fig. 9 k-means', frame: 25, summary: '5 tháng < 31 ngày = 444 bản ghi', accentColor: '#0284C7' },
  { id: 'f10', label: '2. Fig. 10 Hier.', frame: 80, summary: '7 tháng 31 ngày + T02 = 735 bản ghi', accentColor: '#059669' },
  { id: 'dedup', label: '3. HashMap Dedup', frame: 135, summary: 'Loại trùng tháng 02-1907 (−84)', accentColor: '#D97706' },
  { id: 'f11', label: '4. Fig. 11 Hợp 12T', frame: 220, summary: '444 + 735 − 84 = 1.095 bản ghi', accentColor: '#EA580C' },
];

export const Slide11ResultUnionTime: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top Interactive Set-Union Walkthrough */}
        <InteractiveSimulationStage
          component={MonthUnionHashMap25D}
          durationInFrames={240}
          compositionWidth={1180}
          compositionHeight={335}
          isPlaying={isPlaying}
          steps={UNION_STEPS}
          playerHeightClass="h-[268px]"
        />

        {/* Bottom 5/7 Split */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          <SpotlightCard accent="cyan" className="col-span-5 p-3.5" delay={0.08}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                <Clock className="h-4 w-4" />
                <span>Thời gian Chạy · Fig. 8</span>
              </div>
              <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10.5px] font-bold text-orange-800">
                11s &lt; 5s + 9s
              </span>
            </div>

            <div className="mt-2.5 space-y-2">
              {BENCHMARK_METRICS.map((m, idx) => (
                <div key={m.algorithm} className="flex items-center gap-3 text-[12px]">
                  <span className="w-28 shrink-0 font-bold text-slate-800">{m.algorithm}</span>
                  <div className="h-5 flex-1 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.timeSec / 12) * 100}%` }}
                      transition={{ duration: 0.75, delay: 0.12 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full items-center justify-end rounded-full pr-2 font-mono text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.timeSec}s
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard accent="ember" className="col-span-7 p-3.5" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-orange-700">
                  <SearchCheck className="h-4 w-4" />
                  <span>Bằng chứng Quy mô Từ Figs 9–11 (Không phải Big Data)</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-800">
                  <HardDrive className="h-3.5 w-3.5" /> ~100 KB
                </span>
              </div>

              <div className="my-1.5 grid grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-center shadow-sm">
                  <div className="font-mono text-[10px] font-bold text-sky-700">k-means (5T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-slate-900">
                    <AnimatedNumber value={444} />
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-center shadow-sm">
                  <div className="font-mono text-[10px] font-bold text-emerald-700">Hier. (8T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-slate-900">
                    + <AnimatedNumber value={735} />
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white px-3 py-1.5 text-center shadow-sm">
                  <div className="font-mono text-[10px] font-bold text-amber-700">Trùng T02-1907</div>
                  <div className="font-mono text-[18px] font-extrabold text-amber-700">− 84</div>
                </div>
                <div className="rounded-xl border border-orange-300 bg-orange-50 px-3 py-1.5 text-center shadow-sm">
                  <div className="font-mono text-[10px] font-bold text-orange-800">Hybrid (12T)</div>
                  <div className="font-mono text-[18px] font-extrabold text-orange-700">
                    <AnimatedNumber value={1095} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11.5px] font-medium text-slate-700">
                <DatabaseZap className="h-4 w-4 shrink-0 text-orange-600" />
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
