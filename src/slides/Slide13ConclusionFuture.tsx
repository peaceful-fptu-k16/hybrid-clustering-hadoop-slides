import React from 'react';
import {
  AlertTriangle,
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
  {
    icon: Layers,
    text: 'Đặt ra ý tưởng bù trừ độ phủ giữa k-means và Hierarchical: ghép đủ 12/12 tháng (F₁ = 0.90).',
  },
  {
    icon: ShieldCheck,
    text: 'Trích xuất thành công chuỗi nhiệt độ cực đại từng ngày của tập NCDC năm 1907 trên Hadoop.',
  },
  {
    icon: AlertTriangle,
    text: 'Thẳng thắn ghi nhận nhược điểm bản lai chạy chậm nhất (11s) so với hai thuật toán đơn lẻ.',
  },
];

const UPGRADES: {
  icon: typeof Cpu;
  fromTo: string;
  title: string;
  desc: string;
  target: string;
  accent: SpotlightAccent;
  iconCls: string;
}[] = [
  {
    icon: Cpu,
    fromTo: 'BufferedReader → InputFormat / Spark',
    title: '1. InputFormat & Apache Spark MLlib',
    desc: 'Loại bỏ đọc tệp bằng Java BufferedReader; chuyển sang xử lý lặp trong RAM trên Spark MLlib với đặc tả đầy đủ cặp <Key, Value> và cơ chế Shuffle phân tán.',
    target: 'Mục tiêu: Giữ nguyên InputSplit HDFS, tăng tốc 10\u2011100×.',
    accent: 'ember',
    iconCls: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Layers,
    fromTo: 'O(N³) → Tuyến tính O(N)',
    title: '2. Dùng Bisecting k-means / BIRCH',
    desc: 'Thay Hierarchical O(N³)/O(N²) bằng thuật toán phân cấp tuyến tính; nếu giữ cơ chế lai phải định nghĩa rõ công thức ngưỡng ngoại lai (outlier threshold).',
    target: 'Mục tiêu: Chấm dứt bùng nổ RAM O(N²) trên Big Data thật.',
    accent: 'cyan',
    iconCls: 'bg-sky-100 text-sky-600',
  },
  {
    icon: Gauge,
    fromTo: 'P/R → Silhouette / DBI / SSE',
    title: '3. Đo bằng Silhouette, DBI, CH & SSE',
    desc: 'Áp dụng đúng bộ chỉ số đánh giá học không giám sát (Silhouette Score, Davies–Bouldin, Calinski–Harabasz, SSE) thay vì Precision/Recall thiếu Ground Truth.',
    target: 'Mục tiêu: Đánh giá chuẩn xác độ gắn kết và tách biệt cụm.',
    accent: 'emerald',
    iconCls: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: DatabaseZap,
    fromTo: '100 KB → Đa GB & Scalability',
    title: '4. Chuẩn Tái lập & Đo Scalability',
    desc: 'Công bố đầy đủ cấu hình phần cứng, số node cụm Hadoop, dung lượng GB/TB, số vòng lặp hội tụ và đo biểu đồ Execution Time, Speedup, Scale-up.',
    target: 'Mục tiêu: Chứng minh năng lực mở rộng tuyến tính đa nút.',
    accent: 'violet',
    iconCls: 'bg-violet-100 text-violet-600',
  },
];

export const Slide13ConclusionFuture: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      {/* Clean 5/7 Editorial Split — eliminates wasted 100px empty arrow gutter */}
      <div className="grid h-full grid-cols-12 items-stretch gap-4">
        {/* Left 5 Cols: Authors' Conclusion + Max Temp Paradox */}
        <div className="col-span-5 flex flex-col justify-between gap-3.5">
          <SpotlightCard accent="slate" className="p-4" delay={0.05}>
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2 font-display text-[15px] font-extrabold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Kết luận &amp; Điểm Đáng Trân Trọng (Mục 6)</span>
            </div>
            <div className="mt-3 space-y-2.5">
              {AUTHOR_POINTS.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.text}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[12.8px] font-semibold leading-snug text-slate-800"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{c.text}</span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <SpotlightCard accent="amber" className="flex-1 p-4" delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-3">
              <div className="border-b border-amber-200/80 pb-2 font-display text-[15px] font-extrabold text-amber-950">
                Nghịch lý Mục tiêu “Tìm Nhiệt độ Cực đại (Max Temp)”
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <div className="text-[12px] font-extrabold text-emerald-900">Chuẩn MapReduce</div>
                  <div className="mt-1 font-mono text-[14.5px] font-extrabold text-emerald-700">1 lệnh MAX · O(n)</div>
                </div>
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-3">
                  <div className="text-[12px] font-extrabold text-orange-900">Cách bài báo làm</div>
                  <div className="mt-1 font-mono text-[14.5px] font-extrabold text-orange-700">Gom cụm lai · 11s</div>
                </div>
              </div>

              <p className="text-pretty-vi text-[13px] leading-relaxed text-slate-700">
                Để tìm ngày nóng nhất trong năm chỉ cần một lượt quét so sánh tuyến tính <code>O(n)</code>. Mọi phép phân cụm không làm rơi dòng dữ liệu nào đều cho ra đúng một giá trị cực đại duy nhất!
              </p>

              <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12.2px] font-bold text-amber-950">
                → Đề tài nên đổi mục tiêu sang phân vùng khí hậu đa chiều (nhiệt độ, độ ẩm, gió, áp suất).
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: Spacious 2x2 Modernization Blueprint Mapped 1-to-1 to the 4 Critique Groups */}
        <div className="col-span-7 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-white px-4 py-2.5 shadow-sm">
            <span className="inline-flex items-center gap-2 font-display text-[14.5px] font-extrabold text-sky-900">
              <Sparkles className="h-4 w-4 text-sky-600" />
              4 Hướng Nâng cấp Chuẩn Công nghiệp (Khắc phục 4 Nhóm Lỗi)
            </span>
            <span className="rounded-md bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-sky-700">
              Future Work
            </span>
          </div>

          <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3.5">
            {UPGRADES.map((u, idx) => {
              const Icon = u.icon;
              return (
                <SpotlightCard key={u.title} accent={u.accent} className="p-4" delay={0.07 * (idx + 1)}>
                  <div className="flex h-full flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${u.iconCls}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10.5px] font-extrabold text-slate-700">
                        {u.fromTo}
                      </span>
                    </div>
                    <h3 className="font-display text-[15px] font-extrabold leading-snug text-slate-900">{u.title}</h3>
                    <p className="text-pretty-vi text-[12.8px] leading-snug text-slate-700">{u.desc}</p>
                    <div className="border-t border-slate-100 pt-2 text-[11.8px] font-bold text-slate-800">
                      {u.target}
                    </div>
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
