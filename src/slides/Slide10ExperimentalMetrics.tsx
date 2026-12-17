import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, BarChart3, CheckCircle2, Sigma } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const CHARTS = [
  { title: 'Hình 5 · Precision', sub: 'Độ chính xác báo cáo', key: 'precision' as const },
  { title: 'Hình 6 · Recall', sub: 'Độ phủ hồi tưởng', key: 'recall' as const },
  { title: 'Hình 7 · F-measure', sub: 'Trung bình điều hòa F₁', key: 'fMeasure' as const },
];

const BAR_PALETTE = [
  { top: '#7DD3FC', front: '#0284C7', side: '#0369A1', short: 'k-means' },
  { top: '#6EE7B7', front: '#059669', side: '#047857', short: 'Hier.' },
  { top: '#FDBA74', front: '#EA580C', side: '#C2410C', short: 'Hybrid' },
];

const MONTH_COVERAGE_PROOF = [
  { name: 'k-means', months: 5, calc: '5 ÷ 12 tháng = 0.416', rep: '0.41', activeBg: 'bg-sky-500' },
  { name: 'Hierarchical', months: 8, calc: '8 ÷ 12 tháng = 0.666', rep: '0.66', activeBg: 'bg-emerald-500' },
  { name: 'Hybrid (Lai)', months: 12, calc: '12 ÷ 12 tháng = 1.00', rep: '0.99', activeBg: 'bg-orange-500' },
];

export const Slide10ExperimentalMetrics: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: 3 True 2.5D Isometric Extruded Column Charts */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3.5">
          <div className="grid flex-1 grid-cols-3 gap-3.5">
            {CHARTS.map((ch, cIdx) => (
              <SpotlightCard key={ch.title} accent="slate" className="flex flex-col justify-between p-3.5" delay={cIdx * 0.07}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[13px] font-extrabold text-slate-900">{ch.title}</span>
                    <BarChart3 className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="text-[11px] font-medium text-slate-500">{ch.sub}</div>
                </div>

                {/* Isometric 3D SVG Bar Chart */}
                <div className="my-2 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFF] p-1">
                  <svg viewBox="0 0 200 195" className="h-[222px] w-full">
                    {/* Floor Platform */}
                    <polygon points="14,166 186,166 194,158 22,158" fill="#E2E8F0" />
                    {[48, 88, 128].map((gy) => (
                      <line key={gy} x1="18" y1={gy} x2="188" y2={gy} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}

                    {BENCHMARK_METRICS.map((m, mIdx) => {
                      const val = m[ch.key];
                      const pal = BAR_PALETTE[mIdx];
                      const maxH = 118;
                      const barH = Math.max(12, Math.round(val * maxH));
                      const x = 26 + mIdx * 54;
                      const w = 30;
                      const baseY = 164;
                      const topY = baseY - barH;
                      const dx = 9;
                      const dy = -6;

                      return (
                        <motion.g
                          key={m.algorithm}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.12 + mIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {/* Front 3D Face */}
                          <rect x={x} y={topY} width={w} height={barH} fill={pal.front} stroke="#FFFFFF" strokeWidth="0.8" />
                          {/* Right Shaded Wall */}
                          <polygon
                            points={`${x + w},${topY} ${x + w + dx},${topY + dy} ${x + w + dx},${baseY + dy} ${x + w},${baseY}`}
                            fill={pal.side}
                            stroke="#FFFFFF"
                            strokeWidth="0.8"
                          />
                          {/* Top Isometric Bevel */}
                          <polygon
                            points={`${x},${topY} ${x + dx},${topY + dy} ${x + w + dx},${topY + dy} ${x + w},${topY}`}
                            fill={pal.top}
                            stroke="#FFFFFF"
                            strokeWidth="0.8"
                          />
                          {/* Value Label */}
                          <text
                            x={x + w / 2 + 3}
                            y={topY - 11}
                            textAnchor="middle"
                            fill="#0F172A"
                            fontSize="12.5"
                            fontFamily='"JetBrains Mono", monospace'
                            fontWeight="800"
                          >
                            {val.toFixed(2)}
                          </text>
                          {/* Algo Label */}
                          <text
                            x={x + w / 2}
                            y="184"
                            textAnchor="middle"
                            fill={pal.side}
                            fontSize="10.5"
                            fontWeight="800"
                          >
                            {pal.short}
                          </text>
                        </motion.g>
                      );
                    })}
                  </svg>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <SpotlightCard accent="emerald" className="px-4 py-3" delay={0.24}>
            <div className="flex items-center justify-between gap-3 text-[12px]">
              <div className="flex items-center gap-2 font-semibold text-emerald-950">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  <strong>Kiểm tra công thức F₁ = 2·P·R / (P + R):</strong> Cả 3 cột F-measure (<strong>0.30 · 0.56 · 0.90</strong>) đều được tác giả tính toán <strong>khớp chính xác 100%</strong> từ P và R.
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: Visual 12-Month Slot Proof of Custom Precision Formula */}
        <SpotlightCard accent="crimson" className="col-span-5 flex flex-col justify-between p-5" delay={0.14}>
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              <AlertOctagon className="h-4 w-4" />
              <span>Giải mã Công thức Precision “Đếm Tháng” (Mục 5.1)</span>
            </div>
            <p className="mt-2 text-pretty-vi text-[12px] leading-relaxed text-slate-700">
              Thay vì đo độ chính xác phân loại từng điểm, tác giả tự định nghĩa lại công thức ở trang 244 bằng <strong>tỷ lệ số cụm tìm được trên tổng 12 tháng</strong>:
            </p>

            <div className="keycap-3d my-3 flex items-center justify-center gap-2 rounded-xl border border-rose-300 border-b-rose-500 bg-white px-3 py-2.5 font-mono text-[12px] font-extrabold text-rose-800">
              <Sigma className="h-4 w-4 text-rose-600" />
              <span>Precision = Số tháng gom được ÷ 12 tháng</span>
            </div>

            {/* Visual 12-Month Slot Meters! */}
            <div className="space-y-2.5">
              {MONTH_COVERAGE_PROOF.map((row) => (
                <div key={row.name} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-extrabold text-slate-900">{row.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11.5px] text-slate-600">{row.calc}</span>
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono font-extrabold text-rose-700">
                        Báo ghi {row.rep}
                      </span>
                    </div>
                  </div>
                  {/* 12 Visual Month Boxes */}
                  <div className="mt-2 grid grid-cols-12 gap-1">
                    {Array.from({ length: 12 }).map((_, mIdx) => (
                      <div
                        key={mIdx}
                        className={`h-3 rounded-sm ${
                          mIdx < row.months ? row.activeBg : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-[11.5px] leading-snug text-rose-950">
            <strong>Kết luận phản biện:</strong> Con số <code>0.99</code> thực chất chỉ nói rằng Hybrid <strong>gom đủ 12/12 tháng</strong>, không phản ánh độ tinh khiết của cụm nhiệt độ.
          </div>
        </SpotlightCard>
      </div>
    </SlideChrome>
  );
};
