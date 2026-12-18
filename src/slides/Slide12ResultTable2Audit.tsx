import React from 'react';
import { AlertOctagon, CalendarRange, Filter, GitCompare, ShieldAlert } from 'lucide-react';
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
    title: 'Lỗi 1 · TP rate = 1.2 (Vượt trần 100%!)',
    visual: 'Miền hợp lệ: [0.00 ────── 1.00]   ❌ 1.20',
    detail:
      'Theo định nghĩa xác suất, TP rate = TP / (TP + FN) luôn bị chặn cứng trong đoạn [0, 1]. Giá trị 1.2 ở dòng Hybrid là bất khả thi — khả năng cao do chia nhầm 12 tháng cho mẫu số 10.',
    impact: 'Hệ quả: Phá vỡ tính hợp lệ toán học cơ bản của toàn bảng kết quả.',
  },
  {
    id: 2,
    icon: GitCompare,
    title: 'Lỗi 2 · Hai cột cùng công thức lại lệch số',
    visual: 'TP rate (1.00)   ≠   Recall (0.24)   ❌',
    detail:
      'Trong Học máy, True Positive Rate (TPR) và Recall là hai tên gọi của CÙNG một phép chia. Thế nhưng cả 3 dòng đều mâu thuẫn nặng (1.00 vs 0.24; 0.901 vs 0.49; 1.2 vs 0.82).',
    impact: 'Hệ quả: Chứng tỏ hai cột được tính từ hai nguồn hoặc hai phép tính rời rạc.',
  },
  {
    id: 3,
    icon: CalendarRange,
    title: 'Lỗi 3 · Nhầm “Số Tháng” thành “Data point”',
    visual: 'Ghi 12, 5, 8 (Tháng)  ≠  1.095, 444, 735 (Dòng)',
    detail:
      'Cột cuối ghi nhãn Data point (số điểm dữ liệu), nhưng các giá trị 12, 5, 8 thực chất là số cụm tháng từ Hình 9–11 — vô tình che khuất quy mô thật chỉ 1.095 bản ghi (~100 KB).',
    impact: 'Hệ quả: Gây hiểu nhầm nghiêm trọng về quy mô thực nghiệm Big Data.',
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
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Interactive Error Filter Bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-extrabold uppercase text-slate-800">
              <Filter className="h-4 w-4 text-orange-600" />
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
                className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-extrabold transition ${
                  focusError === btn.id
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-[11.5px] font-bold text-slate-600">
            Table 2 · Tổng hợp Thực nghiệm (Trang 246)
          </span>
        </div>

        {/* High-Contrast Executive Table 2 Matrix */}
        <SpotlightCard accent="slate" className="p-3" delay={0.05}>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-[13.5px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left font-mono text-[11.5px] uppercase tracking-wider text-slate-700">
                  <th className="px-4 py-2.5">Thuật toán</th>
                  <th className="px-4 py-2.5">TP rate</th>
                  <th className="px-4 py-2.5">FP rate</th>
                  <th className="px-4 py-2.5">Precision</th>
                  <th className="px-4 py-2.5">Recall</th>
                  <th className="px-4 py-2.5">F-measure</th>
                  <th className="px-4 py-2.5">Time (s)</th>
                  <th className="px-4 py-2.5">Data point (Thực tế: Số tháng)</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK_METRICS.map((m, idx) => {
                  const isHybrid = idx === 2;
                  const isKmeans = idx === 0;
                  return (
                    <tr key={m.algorithm} className="border-t border-slate-100 font-medium text-slate-800">
                      <td className="px-4 py-2.5 font-extrabold" style={{ color: m.color }}>
                        {m.algorithm}
                      </td>
                      <td
                        className={`px-4 py-2.5 font-mono font-extrabold transition ${
                          (isHybrid && isHL(1)) || (isKmeans && isHL(2))
                            ? 'bg-rose-50 text-rose-700 ring-2 ring-inset ring-rose-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.tpRate}
                        {isHybrid && isHL(1) && (
                          <span className="ml-1.5 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] text-white">&gt; 1.0!</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-mono">{m.fpRate}</td>
                      <td className="px-4 py-2.5 font-mono">{m.precision.toFixed(2)}</td>
                      <td
                        className={`px-4 py-2.5 font-mono font-extrabold transition ${
                          isKmeans && isHL(2)
                            ? 'bg-rose-50 text-rose-700 ring-2 ring-inset ring-rose-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.recall.toFixed(2)}
                        {isKmeans && isHL(2) && (
                          <span className="ml-1.5 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] text-white">≠ 1.00</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-mono">{m.fMeasure.toFixed(2)}</td>
                      <td className="px-4 py-2.5 font-mono">{m.timeSec}</td>
                      <td
                        className={`px-4 py-2.5 font-mono font-extrabold transition ${
                          isHL(3)
                            ? 'bg-amber-50 text-amber-800 ring-2 ring-inset ring-amber-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.months}{' '}
                        <span className="text-[12px] font-semibold text-slate-500">tháng ({m.records} dòng)</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SpotlightCard>

        {/* 3 Rich Visual Proof Error Cards filling middle space cleanly */}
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
                delay={0.06 * err.id}
              >
                <div className="flex h-full flex-col justify-between gap-2.5">
                  <div className="flex items-center gap-2 font-display text-[14.5px] font-extrabold text-rose-900">
                    <Icon className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{err.title}</span>
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-white px-3 py-2 text-center font-mono text-[11.5px] font-extrabold text-rose-700 shadow-sm">
                    {err.visual}
                  </div>
                  <p className="text-pretty-vi text-[12.8px] leading-relaxed text-slate-700">{err.detail}</p>
                  <div className="border-t border-rose-100 pt-2 text-[12px] font-bold text-rose-800">
                    {err.impact}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Unsupervised Ground Truth Missing Verdict Banner */}
        <div className="surface-amber flex items-center gap-3 px-4 py-2.5 text-[13px] text-amber-950">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-pretty-vi">
            <strong>Gốc rễ phương pháp luận:</strong> Tập thời tiết NCDC không có nhãn phân lớp (<strong>Ground Truth</strong>), nên toàn bộ các cột <code>TP rate</code>, <code>FP rate</code>, <code>Precision</code>, <code>Recall</code> đều thiếu cơ sở toán học để lập ma trận nhầm lẫn chuẩn.
          </p>
        </div>
      </div>
    </SlideChrome>
  );
};
