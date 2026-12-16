import React from 'react';
import { AlertOctagon, CalendarRange, CheckCircle2, Filter, GitCompare } from 'lucide-react';
import { BENCHMARK_METRICS, SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  focusError?: number | null;
  onChangeFocusError?: (err: number | null) => void;
}

const AUDIT_ERRORS = [
  {
    id: 1,
    icon: AlertOctagon,
    title: 'Lỗi 1 · TP rate = 1.2 (Bất khả thi)',
    detail:
      'True Positive Rate = TP / (TP + FN) là tỷ lệ xác suất thuộc [0, 1]. Giá trị 1.2 (120%) ở thuật toán Hybrid hoàn toàn sai toán học.',
  },
  {
    id: 2,
    icon: GitCompare,
    title: 'Lỗi 2 · TPR = 1.00 mâu thuẫn Recall = 0.24',
    detail:
      'Về định nghĩa, TP rate và Recall là hai tên gọi của cùng một công thức (TPR ≡ Recall). Cả 3 hàng trong bảng đều lệch nhau.',
  },
  {
    id: 3,
    icon: CalendarRange,
    title: 'Lỗi 3 · "Data point" thực chất là Số Tháng',
    detail:
      'Giá trị 12, 5, 8 ở cột cuối chính là số cụm tháng trong Figs 9–11, không phải số điểm dữ liệu (1.095, 444 và 735 bản ghi).',
  },
];

export const Slide12ResultTable2Audit: React.FC<Props> = ({
  slide,
  totalSlides,
  focusError = null,
  onChangeFocusError,
}) => {
  const isHL = (errId: number) => focusError === null || focusError === errId;

  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3.5">
        {/* Top Segmented Focus Controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-slate-300">
              <Filter className="h-4 w-4 text-orange-400" />
              <span>Soi lỗi Table 2:</span>
            </span>
            {[
              { id: null, label: 'Tất cả 3 lỗi' },
              { id: 1, label: 'Lỗi 1: TP = 1.2' },
              { id: 2, label: 'Lỗi 2: TPR ≠ Recall' },
              { id: 3, label: 'Lỗi 3: Data point = Tháng' },
            ].map((btn) => (
              <button
                key={String(btn.id)}
                type="button"
                onClick={() => onChangeFocusError?.(btn.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  focusError === btn.id
                    ? 'bg-rose-500/25 text-rose-200 ring-1 ring-rose-400/55 shadow'
                    : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] font-bold text-slate-400">
            Table 2 · Final result analysis (Trang 246)
          </span>
        </div>

        {/* Luminous Dark Table 2 */}
        <SpotlightCard accent="slate" className="p-4" delay={0.05}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#050914]">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.05] text-left font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  <th className="px-3.5 py-2.5">Algorithm</th>
                  <th className="px-3.5 py-2.5">TP rate</th>
                  <th className="px-3.5 py-2.5">FP rate</th>
                  <th className="px-3.5 py-2.5">Precision</th>
                  <th className="px-3.5 py-2.5">Recall</th>
                  <th className="px-3.5 py-2.5">F-measure</th>
                  <th className="px-3.5 py-2.5">Time (s)</th>
                  <th className="px-3.5 py-2.5">Data point (Thực: Số tháng)</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK_METRICS.map((m, idx) => {
                  const isHybrid = idx === 2;
                  const isKmeans = idx === 0;
                  return (
                    <tr key={m.algorithm} className="border-t border-white/10 font-medium text-slate-200">
                      <td className="px-3.5 py-3 font-extrabold" style={{ color: m.color }}>
                        {m.algorithm}
                      </td>
                      <td
                        className={`px-3.5 py-3 font-mono font-extrabold transition ${
                          (isHybrid && isHL(1)) || (isKmeans && isHL(2))
                            ? 'bg-rose-500/20 text-rose-300 ring-1 ring-inset ring-rose-400/60'
                            : 'text-slate-300'
                        }`}
                      >
                        {m.tpRate}
                      </td>
                      <td className="px-3.5 py-3 font-mono">{m.fpRate}</td>
                      <td className="px-3.5 py-3 font-mono">{m.precision.toFixed(2)}</td>
                      <td
                        className={`px-3.5 py-3 font-mono font-extrabold transition ${
                          isKmeans && isHL(2)
                            ? 'bg-rose-500/20 text-rose-300 ring-1 ring-inset ring-rose-400/60'
                            : 'text-slate-300'
                        }`}
                      >
                        {m.recall.toFixed(2)}
                      </td>
                      <td className="px-3.5 py-3 font-mono">{m.fMeasure.toFixed(2)}</td>
                      <td className="px-3.5 py-3 font-mono">{m.timeSec}</td>
                      <td
                        className={`px-3.5 py-3 font-mono font-extrabold transition ${
                          isHL(3)
                            ? 'bg-amber-500/20 text-amber-300 ring-1 ring-inset ring-amber-400/60'
                            : 'text-slate-300'
                        }`}
                      >
                        {m.months}{' '}
                        <span className="text-[11px] font-normal text-slate-400">({m.records} bản ghi)</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SpotlightCard>

        {/* 3 Clickable Verdict Cards */}
        <div className="grid flex-1 grid-cols-3 gap-4">
          {AUDIT_ERRORS.map((err) => {
            const active = isHL(err.id);
            const Icon = err.icon;
            return (
              <SpotlightCard
                key={err.id}
                accent={active ? 'crimson' : 'slate'}
                asButton
                onClick={() => onChangeFocusError?.(focusError === err.id ? null : err.id)}
                className={`p-4 transition ${active ? 'opacity-100' : 'opacity-45'}`}
                delay={0.08 * err.id}
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-rose-300">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{err.title}</span>
                </div>
                <p className="mt-2 text-pretty-vi text-[12px] leading-snug text-slate-200">{err.detail}</p>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="glass-emerald flex items-center gap-2 px-4 py-2 text-[12px] font-semibold text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            Nhấp trực tiếp vào từng thẻ lỗi hoặc nút lọc phía trên để đối chiếu nhanh ô bị sai (đồng bộ trực tiếp với màn hình Presenter).
          </span>
        </div>
      </div>
    </SlideChrome>
  );
};
