import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, Clock, DatabaseZap, Image, SearchCheck } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage } from '../components/InteractiveSimulationStage';
import { MonthUnionHashMap25D } from '../remotion/compositions/MonthUnionHashMap25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

export const Slide11ResultUnionTime: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Continuous Seamless Looping Set-Union Diagram (No Step Bar / Replay) */}
        <InteractiveSimulationStage
          component={MonthUnionHashMap25D}
          durationInFrames={260}
          compositionWidth={1180}
          compositionHeight={335}
          isPlaying={isPlaying}
          loop
          hideControls
          playerHeightClass="h-[270px]"
        />

        {/* Bottom 3-Column Rich Analysis: Runtime + 1.095 Scale Proof + Reproducibility/Scalability Flaw #4 */}
        <div className="grid flex-1 grid-cols-12 gap-3.5">
          {/* Col 1 (4 cols): Runtime Comparison (Fig. 8) */}
          <SpotlightCard accent="cyan" className="col-span-4 p-3.5" delay={0.06}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-sky-800">
                  <Clock className="h-4 w-4 text-sky-600" />
                  <span>Thời gian Chạy · Hình 8</span>
                </div>
                <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-orange-800">
                  Chậm nhất: 11s
                </span>
              </div>

              <div className="space-y-2">
                {BENCHMARK_METRICS.map((m, idx) => (
                  <div key={m.algorithm} className="flex items-center gap-2 text-[11.5px]">
                    <span className="w-[104px] shrink-0 whitespace-nowrap font-extrabold text-slate-800">
                      {m.algorithm === 'Hybrid (Đề xuất)' ? 'Hybrid (Lai)' : m.algorithm}
                    </span>
                    <div className="h-5 flex-1 overflow-hidden rounded-full border border-slate-200 bg-slate-100 p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(m.timeSec / 12) * 100}%` }}
                        transition={{ duration: 0.7, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="flex h-full items-center justify-end rounded-full pr-2 font-mono text-[10.5px] font-extrabold text-white"
                        style={{ backgroundColor: m.color }}
                      >
                        {m.timeSec}s
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-pretty-vi text-[11.5px] leading-snug text-slate-600">
                Hybrid chạy nối tiếp 2 thuật toán nên mất <strong>11 giây</strong> (giảm 3s so với <code>5s + 9s = 14s</code> nhờ bỏ qua nhánh đã gom).
              </p>
            </div>
          </SpotlightCard>

          {/* Col 2 (4 cols): 1,095 Rows (~100 KB) Reality Check */}
          <SpotlightCard accent="ember" className="col-span-4 p-3.5" delay={0.11}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-orange-800">
                  <SearchCheck className="h-4 w-4 text-orange-600" />
                  <span>Quy mô Thật (~100 KB)</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-900">
                  <Image className="h-3 w-3 text-amber-700" /> Nhẹ hơn 1 ảnh ĐT
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-center">
                <div className="rounded-lg border border-sky-200 bg-white py-1.5">
                  <div className="font-mono text-[9.5px] font-bold text-sky-700">k-means</div>
                  <div className="font-mono text-[15px] font-extrabold text-slate-900"><AnimatedNumber value={444} /></div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-white py-1.5">
                  <div className="font-mono text-[9.5px] font-bold text-emerald-700">Hier.</div>
                  <div className="font-mono text-[15px] font-extrabold text-slate-900">+<AnimatedNumber value={735} /></div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-white py-1.5">
                  <div className="font-mono text-[9.5px] font-bold text-amber-700">Trùng T02</div>
                  <div className="font-mono text-[15px] font-extrabold text-amber-700">−84</div>
                </div>
                <div className="rounded-lg border border-orange-300 bg-orange-50 py-1.5">
                  <div className="font-mono text-[9.5px] font-bold text-orange-800">Tổng</div>
                  <div className="font-mono text-[15px] font-extrabold text-orange-700"><AnimatedNumber value={1095} /></div>
                </div>
              </div>

              <p className="flex items-start gap-1.5 text-pretty-vi text-[11.5px] leading-snug text-slate-700">
                <DatabaseZap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                <span>
                  <code>365 ngày × 3 lần/ngày = 1.095 dòng</code> (~100 KB); phần lớn 11 giây bị tiêu tốn cho khởi động JVM Hadoop.
                </span>
              </p>
            </div>
          </SpotlightCard>

          {/* Col 3 (4 cols): User's Flaw #4 — Reproducibility & Scalability */}
          <SpotlightCard accent="crimson" className="col-span-4 p-3.5" delay={0.16}>
            <div className="flex h-full flex-col justify-start gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-rose-800">
                <AlertOctagon className="h-4 w-4 shrink-0 text-rose-600" />
                <span>Hạn chế Tái lập &amp; Scalability</span>
              </div>
              <ul className="space-y-1.5 text-pretty-vi text-[11.5px] leading-relaxed text-slate-700">
                <li>
                  • <strong>Thiếu cấu hình Cluster &amp; dữ liệu:</strong> Không công bố dung lượng thật (GB/TB), số lượng node Hadoop, cấu hình phần cứng hay số vòng lặp hội tụ.
                </li>
                <li>
                  • <strong>Bỏ qua kiểm thử Scalability:</strong> Thiếu hoàn toàn biểu đồ đo <strong>Execution Time, Speedup</strong> và <strong>Scale-up</strong> khi tăng kích thước dữ liệu hoặc số lượng node.
                </li>
              </ul>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
