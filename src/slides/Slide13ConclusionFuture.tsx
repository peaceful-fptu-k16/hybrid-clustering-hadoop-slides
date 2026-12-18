import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  DatabaseZap,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard, SpotlightAccent } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const AUTHOR_POINTS = [
  { icon: Layers, text: 'Ý tưởng bù trừ độ phủ: gom đủ 12/12 tháng (F₁ = 0.90).' },
  { icon: ShieldCheck, text: 'Trích xuất đúng nhiệt độ cực đại của tập NCDC năm 1907.' },
  { icon: AlertTriangle, text: 'Thẳng thắn thừa nhận nhược điểm chạy chậm nhất (11s).' },
];

const UPGRADES: {
  icon: typeof Cpu;
  fromTo: string;
  title: string;
  desc: string;
  accent: SpotlightAccent;
  iconCls: string;
}[] = [
  {
    icon: Cpu,
    fromTo: 'BufferedReader → InputFormat / Spark',
    title: '1. Chuẩn InputFormat & Apache Spark MLlib',
    desc: 'Bỏ đọc tệp cục bộ bằng Java BufferedReader; chuyển sang xử lý lặp trong RAM trên Spark MLlib (nhanh hơn 10–100× MapReduce đĩa) với đặc tả rõ cặp <Key, Value>.',
    accent: 'ember',
    iconCls: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Layers,
    fromTo: 'O(N³) → Tuyến tính O(N)',
    title: '2. Dùng Bisecting k-means / BIRCH',
    desc: 'Thay Hierarchical O(N³)/O(N²) bằng thuật toán lai phân cấp tuyến tính; nếu giữ cơ chế lai phải định nghĩa rõ công thức ngưỡng ngoại lai (outlier threshold).',
    accent: 'cyan',
    iconCls: 'bg-sky-100 text-sky-600',
  },
  {
    icon: Gauge,
    fromTo: 'P/R → Silhouette / DBI / SSE',
    title: '3. Đo bằng Silhouette, DBI, CH & SSE',
    desc: 'Áp dụng đúng thước đo học không giám sát (Silhouette Score, Davies–Bouldin, Calinski–Harabasz, SSE) thay vì Precision/Recall không có Ground Truth.',
    accent: 'emerald',
    iconCls: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: DatabaseZap,
    fromTo: '100 KB đơn nút → Đa GB & Scalability',
    title: '4. Chuẩn Tái lập & Đo Scalability',
    desc: 'Công bố đầy đủ cấu hình phần cứng, số node, kích thước GB/TB và vẽ biểu đồ Execution Time, Speedup, Scale-up khi tăng dần dữ liệu & số lượng node.',
    accent: 'violet',
    iconCls: 'bg-violet-100 text-violet-600',
  },
];

export const Slide13ConclusionFuture: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 items-stretch gap-4">
        {/* Left 5 Cols: Authors' Conclusion + Max Temp Paradox */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <SpotlightCard accent="slate" className="p-4" delay={0.05}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Kết luận &amp; Điểm Đáng Trân Trọng (Mục 6)</span>
            </div>
            <div className="mt-2.5 space-y-2">
              {AUTHOR_POINTS.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.text}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold leading-snug text-slate-800"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{c.text}</span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <SpotlightCard accent="amber" className="flex-1 p-4" delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-2">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                Nghịch lý Mục tiêu “Tìm Nhiệt độ Cực đại (Max Temp)”
              </span>

              <div className="grid grid-cols-2 gap-2.5 text-center text-[11.5px]">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
                  <div className="font-extrabold text-emerald-800">Chuẩn MapReduce</div>
                  <div className="mt-0.5 font-mono text-[13px] font-extrabold text-emerald-700">1 lệnh MAX · O(n)</div>
                </div>
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-2">
                  <div className="font-extrabold text-orange-800">Cách bài báo làm</div>
                  <div className="mt-0.5 font-mono text-[13px] font-extrabold text-orange-700">Gom cụm lai · 11s</div>
                </div>
              </div>

              <p className="text-pretty-vi text-[12px] leading-relaxed text-slate-700">
                Để tìm ngày nóng nhất trong năm chỉ cần một lượt quét so sánh lớn nhất tuyến tính <code>O(n)</code>. Mọi phép phân cụm không làm rơi dòng dữ liệu nào đều cho ra cùng một giá trị Max duy nhất!
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Center Arrow Connector */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 text-emerald-700 shadow-sm">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        {/* Right 6 Cols: 2x2 Modernization Blueprint Mapped 1-to-1 to the 4 Critique Groups */}
        <div className="col-span-6 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-white px-4 py-2 shadow-sm">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              <Sparkles className="h-4 w-4 text-sky-600" />
              4 Hướng Nâng cấp Chuẩn Công nghiệp (Khắc phục 4 Nhóm Lỗi)
            </span>
          </div>

          <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3">
            {UPGRADES.map((u, idx) => {
              const Icon = u.icon;
              return (
                <SpotlightCard key={u.title} accent={u.accent} className="p-3.5" delay={0.07 * (idx + 1)}>
                  <div className="flex h-full flex-col justify-between gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${u.iconCls}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[9.5px] font-bold text-slate-700">
                        {u.fromTo}
                      </span>
                    </div>
                    <h3 className="font-display text-[13.5px] font-extrabold leading-snug text-slate-900">{u.title}</h3>
                    <p className="text-pretty-vi text-[11.5px] leading-snug text-slate-600">{u.desc}</p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
