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

const AUTHOR_CHIPS = [
  { icon: Layers, text: 'Gom đủ 12/12 tháng · F₁ đạt 0.90' },
  { icon: ShieldCheck, text: 'Rút ra đúng nhiệt độ cao nhất năm' },
  { icon: AlertTriangle, text: 'Thẳng thắn nhận nhược điểm chậm 11s' },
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
    fromTo: 'Đĩa HDFS → RAM (Nhanh 10–100×)',
    title: '1. Đổi sang Apache Spark MLlib',
    desc: 'Phân cụm cần lặp nhiều vòng; xử lý trên RAM của Spark tránh việc đọc/ghi đĩa chậm chạp.',
    accent: 'ember',
    iconCls: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Layers,
    fromTo: 'O(n²) → Gần tuyến tính O(n)',
    title: '2. Dùng Bisecting k-means / BIRCH',
    desc: 'Thuật toán lai phân cấp chuẩn công nghiệp, không bị tràn RAM khi gặp hàng triệu điểm.',
    accent: 'cyan',
    iconCls: 'bg-sky-100 text-sky-600',
  },
  {
    icon: Gauge,
    fromTo: 'Đếm tháng → Độ chặt nội tại',
    title: '3. Đo bằng Silhouette & DBI',
    desc: 'Đánh giá đúng độ gắn kết trong cụm và độ tách biệt giữa các cụm theo chuẩn Học máy.',
    accent: 'emerald',
    iconCls: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: DatabaseZap,
    fromTo: '100 KB đơn lẻ → Nhiều GB Đa nút',
    title: '4. Kiểm thử Cụm máy chủ thật',
    desc: 'Chạy hàng chục năm dữ liệu NCDC trên nhiều máy chủ để chứng minh khả năng mở rộng.',
    accent: 'violet',
    iconCls: 'bg-violet-100 text-violet-600',
  },
];

export const Slide13ConclusionFuture: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 items-stretch gap-4 pb-1">
        {/* Left 5 Cols: Authors' Conclusion + Max Temp Paradox */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <SpotlightCard accent="slate" className="p-3.5" delay={0.05}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Kết luận &amp; Điểm Đáng Trân Trọng (Mục 6)</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {AUTHOR_CHIPS.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.text}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[12px] font-bold text-slate-800"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{c.text}</span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <SpotlightCard accent="amber" className="flex-1 p-3.5" delay={0.12}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                  Nghịch lý Mục tiêu “Tìm Max Temp”
                </span>
              </div>

              <div className="my-1.5 grid grid-cols-2 gap-2 text-center text-[11px]">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-1.5">
                  <div className="font-extrabold text-emerald-800">Cách chuẩn MapReduce</div>
                  <div className="mt-0.5 font-mono text-xs font-extrabold text-emerald-700">1 lệnh MAX · O(n)</div>
                </div>
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-1.5">
                  <div className="font-extrabold text-orange-800">Cách trong bài báo</div>
                  <div className="mt-0.5 font-mono text-xs font-extrabold text-orange-700">Gom cụm lai · 11s</div>
                </div>
              </div>

              <p className="text-pretty-vi text-[11.5px] leading-snug text-slate-700">
                Tìm ngày nóng nhất chỉ cần quét 1 lượt so sánh lớn nhất. Hơn nữa, mọi cách gom không làm rơi mất dòng dữ liệu nào đều cho ra chung 1 số Max!
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Center 2.5D Arrow Keycap */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="keycap-3d flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300 border-b-emerald-500 bg-emerald-50 text-emerald-700">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        {/* Right 6 Cols: 2x2 Modernization Blueprint */}
        <div className="col-span-6 flex flex-col justify-between gap-2">
          <div className="surface-card flex items-center justify-between px-3.5 py-1.5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              <Sparkles className="h-4 w-4 text-sky-600" />
              4 Hướng Nâng Cấp Chuẩn Công Nghiệp (Từ Cũ → Mới)
            </span>
          </div>

          <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2.5">
            {UPGRADES.map((u, idx) => {
              const Icon = u.icon;
              return (
                <SpotlightCard key={u.title} accent={u.accent} className="p-3" delay={0.07 * (idx + 1)}>
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between gap-1.5">
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${u.iconCls}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="truncate rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-slate-700">
                        {u.fromTo}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-[13.5px] font-extrabold text-slate-900">{u.title}</h3>
                      <p className="mt-0.5 text-pretty-vi text-[11px] leading-snug text-slate-600">{u.desc}</p>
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
