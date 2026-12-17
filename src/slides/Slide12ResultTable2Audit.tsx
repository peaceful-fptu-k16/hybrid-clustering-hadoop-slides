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
    title: 'Lỗi 1 · Tỷ lệ TP rate = 1.2 (Vượt 100%!)',
    visual: 'Thang hợp lệ: [0.00 ────── 1.00]  ❌ 1.20',
    detail:
      'Tỷ lệ phát hiện đúng TP / (TP + FN) không bao giờ vượt quá 1.0 (100%). Con số 1.2 ở dòng Hybrid là bất khả thi toán học.',
  },
  {
    id: 2,
    icon: GitCompare,
    title: 'Lỗi 2 · Hai cột cùng công thức lại khác số',
    visual: 'TP rate (1.00)  ≠  Recall (0.24)  ❌',
    detail:
      'Trong khoa học dữ liệu, TP rate và Recall là 2 tên của CÙNG 1 phép chia. Thế nhưng cả 3 dòng trong bảng đều in 2 số khác hẳn nhau.',
  },
  {
    id: 3,
    icon: CalendarRange,
    title: 'Lỗi 3 · Nhầm “Số Tháng” thành “Số Điểm”',
    visual: 'Ghi 12, 5, 8 (Tháng) ≠ 1.095, 444, 735 (Dòng)',
    detail:
      'Cột cuối đặt tên là Data point (điểm dữ liệu), nhưng con số 12, 5, 8 thực chất là số tháng của Hình 9–11.',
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
        {/* Top Segmented Focus Controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-slate-800">
              <Filter className="h-4 w-4 text-orange-600" />
              <span>Bấm soi từng lỗi trên bảng:</span>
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
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  focusError === btn.id
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] font-bold text-slate-500">
            Table 2 · Bảng kết quả tổng hợp (Trang 246)
          </span>
        </div>

        {/* 2.5D Table 2 with Visual Error Badges */}
        <SpotlightCard accent="slate" className="p-3.5" delay={0.05}>
          <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
            <table className="w-full border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 text-left font-mono text-[11px] uppercase tracking-wider text-slate-700">
                  <th className="px-3.5 py-2.5">Thuật toán</th>
                  <th className="px-3.5 py-2.5">TP rate</th>
                  <th className="px-3.5 py-2.5">FP rate</th>
                  <th className="px-3.5 py-2.5">Precision</th>
                  <th className="px-3.5 py-2.5">Recall</th>
                  <th className="px-3.5 py-2.5">F-measure</th>
                  <th className="px-3.5 py-2.5">Time (s)</th>
                  <th className="px-3.5 py-2.5">Data point (Thực tế: Số tháng)</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK_METRICS.map((m, idx) => {
                  const isHybrid = idx === 2;
                  const isKmeans = idx === 0;
                  return (
                    <tr key={m.algorithm} className="border-t border-slate-100 font-medium text-slate-800">
                      <td className="px-3.5 py-2.5 font-extrabold" style={{ color: m.color }}>
                        {m.algorithm}
                      </td>
                      <td
                        className={`px-3.5 py-2.5 font-mono font-extrabold transition ${
                          (isHybrid && isHL(1)) || (isKmeans && isHL(2))
                            ? 'bg-rose-50 text-rose-700 ring-2 ring-inset ring-rose-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.tpRate}
                        {isHybrid && isHL(1) && (
                          <span className="ml-1.5 rounded bg-rose-600 px-1.5 py-0.5 text-[9.5px] text-white">&gt; 1.0!</span>
                        )}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono">{m.fpRate}</td>
                      <td className="px-3.5 py-2.5 font-mono">{m.precision.toFixed(2)}</td>
                      <td
                        className={`px-3.5 py-2.5 font-mono font-extrabold transition ${
                          isKmeans && isHL(2)
                            ? 'bg-rose-50 text-rose-700 ring-2 ring-inset ring-rose-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.recall.toFixed(2)}
                        {isKmeans && isHL(2) && (
                          <span className="ml-1.5 rounded bg-rose-600 px-1.5 py-0.5 text-[9.5px] text-white">≠ 1.00</span>
                        )}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono">{m.fMeasure.toFixed(2)}</td>
                      <td className="px-3.5 py-2.5 font-mono">{m.timeSec}</td>
                      <td
                        className={`px-3.5 py-2.5 font-mono font-extrabold transition ${
                          isHL(3)
                            ? 'bg-amber-50 text-amber-800 ring-2 ring-inset ring-amber-400'
                            : 'text-slate-700'
                        }`}
                      >
                        {m.months}{' '}
                        <span className="text-[11px] font-semibold text-slate-500">tháng ({m.records} dòng)</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SpotlightCard>

        {/* 3 Visual Proof Error Cards */}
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
                className={`p-3.5 transition ${active ? 'opacity-100' : 'opacity-45'}`}
                delay={0.07 * err.id}
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-rose-800">
                    <Icon className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{err.title}</span>
                  </div>
                  <div className="my-1.5 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-center font-mono text-[10.5px] font-extrabold text-rose-700">
                    {err.visual}
                  </div>
                  <p className="text-pretty-vi text-[11.5px] leading-snug text-slate-700">{err.detail}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="surface-emerald flex items-center gap-2 px-4 py-1.5 text-[11.5px] font-semibold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            Nhấp vào từng thẻ bên dưới hoặc nút lọc phía trên để làm nổi bật đúng ô bị sai (đồng bộ trực tiếp với màn hình Presenter).
          </span>
        </div>
      </div>
    </SlideChrome>
  );
};
