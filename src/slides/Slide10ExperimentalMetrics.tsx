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
  { title: 'Fig. 5 · Precision', key: 'precision' as const, max: 1.15 },
  { title: 'Fig. 6 · Recall', key: 'recall' as const, max: 1.0 },
  { title: 'Fig. 7 · F-measure', key: 'fMeasure' as const, max: 1.0 },
];

const PRECISION_PROOF = [
  { name: 'k-means (5 tháng)', calc: '5 / 12 = 0.4167', rep: '0.41', pct: 41, col: '#0284C7' },
  { name: 'Hierarchical (8 tháng)', calc: '8 / 12 = 0.6667', rep: '0.66', pct: 66, col: '#059669' },
  { name: 'Hybrid (12 tháng)', calc: '12 / 12 = 1.000', rep: '0.99', pct: 99, col: '#EA580C' },
];

export const Slide10ExperimentalMetrics: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: 3 Single-Shot Animated Light Bar Charts */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3.5">
          <div className="grid flex-1 grid-cols-3 gap-3.5">
            {CHARTS.map((ch, cIdx) => (
              <SpotlightCard key={ch.title} accent="slate" className="flex flex-col justify-between p-4" delay={cIdx * 0.08}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-extrabold text-slate-900">{ch.title}</span>
                  <BarChart3 className="h-4 w-4 text-slate-400" />
                </div>

                <div className="my-3 flex h-[238px] items-end justify-around gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-3 pb-3 pt-6">
                  {BENCHMARK_METRICS.map((m, mIdx) => {
                    const val = m[ch.key];
                    const hPct = Math.round((val / ch.max) * 100);
                    return (
                      <div key={m.algorithm} className="flex h-full flex-1 flex-col items-center justify-end">
                        <span className="mb-1.5 font-mono text-[12px] font-extrabold text-slate-900 tabular-nums">
                          {val.toFixed(2)}
                        </span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${hPct}%` }}
                          transition={{ duration: 0.72, delay: 0.14 + mIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full max-w-[40px] rounded-t-lg shadow-sm"
                          style={{ backgroundColor: m.color }}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-around font-mono text-[10.5px] font-bold">
                  <span className="text-[#0284C7]">k-M</span>
                  <span className="text-[#059669]">Hier</span>
                  <span className="text-[#EA580C]">Hybrid</span>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <SpotlightCard accent="emerald" className="px-4 py-3" delay={0.26}>
            <div className="flex items-center justify-between gap-3 text-[12.5px]">
              <div className="flex items-center gap-2 font-semibold text-emerald-900">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  <strong>Kiểm chứng F₁ = 2PR/(P+R):</strong> Hybrid = 0.897 ≈ <strong>0.90</strong> · Hier = 0.562 ≈{' '}
                  <strong>0.56</strong> · k-M = 0.303 ≈ <strong>0.30</strong>
                </span>
              </div>
              <span className="whitespace-nowrap rounded-md bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                Khớp 100%
              </span>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: Custom Precision Formula Detective */}
        <SpotlightCard accent="crimson" className="col-span-5 flex flex-col justify-between p-5" delay={0.16}>
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              <AlertOctagon className="h-4 w-4" />
              <span>Phát hiện Công thức Tự chế (Mục 5.1)</span>
            </div>
            <p className="mt-2.5 text-pretty-vi text-[12.5px] leading-relaxed text-slate-700">
              Văn bản mở đầu nêu đúng định nghĩa <em>pairwise</em>, nhưng ngay bên dưới tác giả viết công thức phi chuẩn:
            </p>

            <div className="my-3 flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-3.5 py-3 font-mono text-[12px] font-extrabold text-rose-700 shadow-sm">
              <Sigma className="h-4 w-4 text-rose-600" />
              <span>Precision = Clusters computed ÷ Actual clusters</span>
            </div>

            <div className="mb-2 text-[12px] font-semibold text-slate-700">
              Truy ngược trên 12 tháng thực tế (Mục 5.5):
            </div>

            <div className="space-y-2.5">
              {PRECISION_PROOF.map((row, rIdx) => (
                <div key={row.name} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold" style={{ color: row.col }}>
                      {row.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-500">{row.calc}</span>
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono font-extrabold text-rose-700">
                        {row.rep}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${row.pct}%` }}
                      transition={{ duration: 0.7, delay: 0.25 + rIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: row.col }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[11.5px] leading-snug text-rose-900">
            <strong>Bằng chứng định lượng:</strong> Tác giả thực chất đo <strong>tỷ lệ độ phủ số tháng</strong> (Cluster Coverage), không phải Precision phân cụm chuẩn.
          </div>
        </SpotlightCard>
      </div>
    </SlideChrome>
  );
};
