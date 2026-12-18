import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, BarChart3, CheckCircle2, Scale, Sigma } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const CHARTS = [
  { title: 'Hình 5 · Precision', sub: 'Tỷ lệ cụm báo cáo', key: 'precision' as const },
  { title: 'Hình 6 · Recall', sub: 'Độ phủ hồi tưởng', key: 'recall' as const },
  { title: 'Hình 7 · F-measure', sub: 'Trung bình điều hòa F₁', key: 'fMeasure' as const },
];

const BAR_PALETTE = [
  { top: '#7DD3FC', front: '#0284C7', side: '#0369A1', short: 'k-means' },
  { top: '#6EE7B7', front: '#059669', side: '#047857', short: 'Hier.' },
  { top: '#FDBA74', front: '#EA580C', side: '#C2410C', short: 'Hybrid' },
];

const MONTH_COVERAGE_PROOF = [
  { name: 'k-means', months: 5, calc: '5 ÷ 12 = 0.416', rep: '0.41', activeBg: 'bg-sky-500', activeTxt: 'text-white' },
  { name: 'Hierarchical', months: 8, calc: '8 ÷ 12 = 0.666', rep: '0.66', activeBg: 'bg-emerald-500', activeTxt: 'text-white' },
  { name: 'Hybrid (Lai)', months: 12, calc: '12 ÷ 12 = 1.00', rep: '0.99', activeBg: 'bg-orange-500', activeTxt: 'text-white' },
];

export const Slide10ExperimentalMetrics: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-4">
        {/* Left 7 Cols: 3 Tall Isometric 3D Column Charts + Rich Unsupervised vs Supervised Critique */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3.5">
          <div className="grid grid-cols-3 gap-3">
            {CHARTS.map((ch, cIdx) => (
              <SpotlightCard key={ch.title} accent="slate" className="flex flex-col justify-between p-3.5" delay={cIdx * 0.06}>
                <div className="flex items-center justify-between gap-1">
                  <div>
                    <div className="font-display text-[14.5px] font-extrabold text-slate-900">{ch.title}</div>
                    <div className="text-[11.5px] font-medium text-slate-500">{ch.sub}</div>
                  </div>
                  <BarChart3 className="h-4 w-4 shrink-0 text-slate-400" />
                </div>

                <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFD] p-1">
                  <svg viewBox="0 0 200 185" className="h-[224px] w-full">
                    <polygon points="14,158 186,158 194,150 22,150" fill="#E2E8F0" />
                    {[42, 82, 122].map((gy) => (
                      <line key={gy} x1="18" y1={gy} x2="188" y2={gy} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}

                    {BENCHMARK_METRICS.map((m, mIdx) => {
                      const val = m[ch.key];
                      const pal = BAR_PALETTE[mIdx];
                      const maxH = 112;
                      const barH = Math.max(12, Math.round(val * maxH));
                      const x = 26 + mIdx * 54;
                      const w = 30;
                      const baseY = 156;
                      const topY = baseY - barH;
                      const dx = 9;
                      const dy = -6;

                      return (
                        <motion.g
                          key={m.algorithm}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.55, delay: 0.1 + mIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <rect x={x} y={topY} width={w} height={barH} fill={pal.front} stroke="#FFFFFF" strokeWidth="0.8" />
                          <polygon
                            points={`${x + w},${topY} ${x + w + dx},${topY + dy} ${x + w + dx},${baseY + dy} ${x + w},${baseY}`}
                            fill={pal.side}
                            stroke="#FFFFFF"
                            strokeWidth="0.8"
                          />
                          <polygon
                            points={`${x},${topY} ${x + dx},${topY + dy} ${x + w + dx},${topY + dy} ${x + w},${topY}`}
                            fill={pal.top}
                            stroke="#FFFFFF"
                            strokeWidth="0.8"
                          />
                          <text
                            x={x + w / 2 + 3}
                            y={topY - 10}
                            textAnchor="middle"
                            fill="#0F172A"
                            fontSize="13"
                            fontFamily='"JetBrains Mono", monospace'
                            fontWeight="800"
                          >
                            {val.toFixed(2)}
                          </text>
                          <text
                            x={x + w / 2}
                            y="175"
                            textAnchor="middle"
                            fill={pal.side}
                            fontSize="11"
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

          {/* Flaw #3: Unsupervised Clustering vs Supervised Classification Metrics */}
          <SpotlightCard accent="violet" className="flex-1 p-4" delay={0.18}>
            <div className="flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-violet-100 pb-2">
                <span className="inline-flex items-center gap-2 font-display text-[15px] font-extrabold text-violet-900">
                  <Scale className="h-4 w-4 shrink-0 text-violet-600" />
                  <span>Sai lệch Thước đo: Dùng chỉ số Có giám sát cho Phân cụm</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" /> F₁ khớp công thức
                </span>
              </div>

              <div className="grid flex-1 grid-cols-2 gap-3 text-[12.8px] leading-snug">
                <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <div className="font-mono text-[11.5px] font-extrabold uppercase text-emerald-800">
                    ✓ Chuẩn Học Không giám sát (Clustering)
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-slate-700">
                    <li>
                      • Đo độ tách biệt &amp; gắn kết nội tại bằng <strong>Silhouette Score</strong> và <strong>Davies–Bouldin (DBI)</strong>.
                    </li>
                    <li>
                      • Dùng <strong>Calinski–Harabasz</strong> hoặc tổng bình phương sai số <strong>SSE</strong> mà không cần nhãn.
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                  <div className="font-mono text-[11.5px] font-extrabold uppercase text-rose-800">
                    ❌ Cách bài báo áp dụng (Classification)
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-slate-700">
                    <li>
                      • Dùng <strong>Precision, Recall, F-measure, Accuracy</strong> — vốn dành cho bài toán phân lớp có nhãn.
                    </li>
                    <li>
                      • <strong>Không nêu nguồn Ground Truth</strong> trên NCDC để làm căn cứ tính <code>TP, FP, TN, FN</code>.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: Full-Height 12-Month Slot Proof of Custom Precision Formula */}
        <SpotlightCard accent="crimson" className="col-span-5 flex flex-col justify-between p-4" delay={0.12}>
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 border-b border-rose-100 pb-2 font-display text-[15.5px] font-extrabold text-rose-900">
                <AlertOctagon className="h-4 w-4 shrink-0 text-rose-600" />
                <span>Giải mã Công thức Precision “Đếm Tháng”</span>
              </div>
              <p className="mt-2.5 text-pretty-vi text-[13px] leading-relaxed text-slate-700">
                Do tập thời tiết NCDC không có nhãn Ground Truth, tác giả tự định nghĩa lại công thức ở Mục 5.1 (trang 244) bằng <strong>tỷ lệ số cụm tháng tìm được trên tổng 12 tháng</strong>:
              </p>

              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-3 py-2.5 font-mono text-[12.5px] font-extrabold text-rose-800 shadow-sm">
                <Sigma className="h-4 w-4 shrink-0 text-rose-600" />
                <span>Precision = Clusters computed ÷ 12 tháng</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-around gap-2.5 py-1">
              {MONTH_COVERAGE_PROOF.map((row) => (
                <div key={row.name} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-extrabold text-slate-900">{row.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12px] font-semibold text-slate-600">{row.calc}</span>
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[11.5px] font-extrabold text-rose-700">
                        Báo ghi {row.rep}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 grid grid-cols-12 gap-1">
                    {Array.from({ length: 12 }).map((_, mIdx) => {
                      const active = mIdx < row.months;
                      return (
                        <div
                          key={mIdx}
                          className={`flex h-5 items-center justify-center rounded font-mono text-[9.5px] font-bold ${
                            active ? `${row.activeBg} ${row.activeTxt}` : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          {mIdx + 1}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.8px] leading-snug text-rose-950">
              <strong>Kết luận phản biện:</strong> Điểm <code>0.99</code> chỉ phản ánh độ phủ <strong>12/12 tháng</strong>, hoàn toàn không đo chất lượng gom cụm nhiệt độ theo chuẩn không giám sát.
            </div>
          </div>
        </SpotlightCard>
      </div>
    </SlideChrome>
  );
};
