import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DatabaseZap, Image, SearchCheck } from 'lucide-react';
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
  { id: 'f9', label: '1. Khay A (k-means)', frame: 25, summary: 'Gồm 5 tháng ngắn (<31 ngày) = 444 dòng', accentColor: '#0284C7' },
  { id: 'f10', label: '2. Khay B (Hier.)', frame: 80, summary: 'Gồm 7 tháng 31 ngày + Tháng 02 = 735 dòng', accentColor: '#059669' },
  { id: 'dedup', label: '3. Phễu HashMap', frame: 135, summary: 'Xóa 1 bản sao Tháng 02 bị lặp (−84 dòng)', accentColor: '#D97706' },
  { id: 'f11', label: '4. Gộp Đủ 12 Tháng', frame: 220, summary: '444 + 735 − 84 = 1.095 dòng (Trọn năm 1907)', accentColor: '#EA580C' },
];

export const Slide11ResultUnionTime: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top 2.5D Set-Union Tray Walkthrough */}
        <InteractiveSimulationStage
          component={MonthUnionHashMap25D}
          durationInFrames={240}
          compositionWidth={1180}
          compositionHeight={335}
          isPlaying={isPlaying}
          steps={UNION_STEPS}
          playerHeightClass="h-[266px]"
        />

        {/* Bottom 5/7 Split */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Runtime Bar Comparison */}
          <SpotlightCard accent="cyan" className="col-span-5 p-3.5" delay={0.08}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
                <Clock className="h-4 w-4 text-sky-600" />
                <span>Thời gian Chạy · Hình 8</span>
              </div>
              <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-orange-800">
                Chậm nhất: 11 giây
              </span>
            </div>

            <div className="mt-2.5 space-y-2">
              {BENCHMARK_METRICS.map((m, idx) => (
                <div key={m.algorithm} className="flex items-center gap-3 text-[12px]">
                  <span className="w-28 shrink-0 font-extrabold text-slate-800">{m.algorithm}</span>
                  <div className="h-5 flex-1 overflow-hidden rounded-full border border-slate-300 bg-slate-100 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.timeSec / 12) * 100}%` }}
                      transition={{ duration: 0.75, delay: 0.12 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-full items-center justify-end rounded-full pr-2.5 font-mono text-[11px] font-extrabold text-white shadow-sm"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.timeSec}s
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-medium text-slate-600">
              Do chạy nối tiếp cả 2 thuật toán (tiết kiệm 3s nhờ bỏ qua lượt cũ: <code>11s &lt; 5s + 9s</code>).
            </p>
          </SpotlightCard>

          {/* Scale Reality Check */}
          <SpotlightCard accent="ember" className="col-span-7 p-3.5" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-orange-800">
                  <SearchCheck className="h-4 w-4 text-orange-600" />
                  <span>Phát hiện Quy mô Thật: Nhẹ Hơn 1 Bức Ảnh Điện Thoại!</span>
                </div>
                <span className="keycap-3d inline-flex items-center gap-1 rounded-lg border border-amber-300 border-b-amber-500 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-900">
                  <Image className="h-3.5 w-3.5 text-amber-600" /> ~100 KB
                </span>
              </div>

              <div className="my-1.5 grid grid-cols-4 gap-2.5">
                <div className="keycap-3d rounded-xl border border-sky-200 border-b-sky-400 bg-white px-3 py-1.5 text-center">
                  <div className="font-mono text-[10px] font-extrabold text-sky-700">Khay k-means</div>
                  <div className="font-mono text-[18px] font-extrabold text-slate-900">
                    <AnimatedNumber value={444} />
                  </div>
                </div>
                <div className="keycap-3d rounded-xl border border-emerald-200 border-b-emerald-400 bg-white px-3 py-1.5 text-center">
                  <div className="font-mono text-[10px] font-extrabold text-emerald-700">Khay Hier.</div>
                  <div className="font-mono text-[18px] font-extrabold text-slate-900">
                    + <AnimatedNumber value={735} />
                  </div>
                </div>
                <div className="keycap-3d rounded-xl border border-amber-200 border-b-amber-400 bg-white px-3 py-1.5 text-center">
                  <div className="font-mono text-[10px] font-extrabold text-amber-700">Trùng Tháng 02</div>
                  <div className="font-mono text-[18px] font-extrabold text-amber-700">− 84</div>
                </div>
                <div className="keycap-3d rounded-xl border border-orange-300 border-b-orange-500 bg-orange-50 px-3 py-1.5 text-center">
                  <div className="font-mono text-[10px] font-extrabold text-orange-800">Tổng Năm 1907</div>
                  <div className="font-mono text-[18px] font-extrabold text-orange-700">
                    <AnimatedNumber value={1095} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11.5px] font-medium text-slate-700">
                <DatabaseZap className="h-4 w-4 shrink-0 text-orange-600" />
                <span>
                  365 ngày × 3 lần đo/ngày = <strong>1.095 dòng (~100 KB)</strong> — chưa đủ kiểm chứng khả năng chịu tải Big Data hàng Terabyte.
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
