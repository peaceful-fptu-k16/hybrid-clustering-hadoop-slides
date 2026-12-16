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
  { icon: Layers, text: 'Phủ 12/12 tháng · F₁ = 0.90' },
  { icon: ShieldCheck, text: 'Tìm đúng Max Temperature' },
  { icon: AlertTriangle, text: 'Thừa nhận thẳng hạn chế 11s' },
];

const UPGRADES: {
  icon: typeof Cpu;
  badge: string;
  title: string;
  desc: string;
  accent: SpotlightAccent;
  iconCls: string;
}[] = [
  {
    icon: Cpu,
    badge: '10–100× Speed',
    title: 'Apache Spark (MLlib)',
    desc: 'Xử lý in-memory tránh ghi đĩa HDFS lặp lại sau mỗi vòng lặp MapReduce.',
    accent: 'ember',
    iconCls: 'bg-orange-500/20 text-orange-300',
  },
  {
    icon: Layers,
    badge: 'Near-Linear O(n)',
    title: 'Bisecting k-means / BIRCH',
    desc: 'Thay Hierarchical O(n²) bằng thuật toán cây phân cấp mở rộng chuẩn công nghiệp.',
    accent: 'cyan',
    iconCls: 'bg-cyan-500/20 text-cyan-300',
  },
  {
    icon: Gauge,
    badge: 'Internal Metrics',
    title: 'Silhouette & Davies-Bouldin',
    desc: 'Đo độ chặt & độ tách cụm chuẩn ML thay cho công thức tỷ lệ cụm hay TP > 1.',
    accent: 'emerald',
    iconCls: 'bg-emerald-500/20 text-emerald-300',
  },
  {
    icon: DatabaseZap,
    badge: 'Multi-Node GB',
    title: 'Thử nghiệm Scale-out thật',
    desc: 'Đo Speedup trên cụm đa nút với nhiều năm NCDC (hàng chục GB, trăm triệu dòng).',
    accent: 'violet',
    iconCls: 'bg-violet-500/20 text-violet-300',
  },
];

export const Slide13ConclusionFuture: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 items-stretch gap-4">
        {/* Left 5 Cols: Authors' Conclusion + Objective Gap */}
        <div className="col-span-5 flex flex-col justify-between gap-3.5">
          <SpotlightCard accent="slate" className="p-4" delay={0.05}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Kết luận Tác giả (Mục 6, tr. 246)</span>
            </div>
            <div className="mt-3 space-y-2">
              {AUTHOR_CHIPS.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.text}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#060B18] px-3 py-2 text-[12.5px] font-semibold text-slate-200"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{c.text}</span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <SpotlightCard accent="amber" className="flex-1 p-4" delay={0.12}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  Lệch pha Mục tiêu Bài toán
                </span>
                <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-amber-200">
                  O(n) vs 11s
                </span>
              </div>
              <h3 className="mt-2 font-display text-[15px] font-extrabold text-white">
                Tìm “Max Temperature” không cần phân cụm
              </h3>
              <p className="mt-1.5 text-pretty-vi text-[12px] leading-relaxed text-slate-200">
                Tìm nhiệt độ lớn nhất chỉ là phép tổng hợp <code className="text-amber-200">MAX</code> trên MapReduce tốn{' '}
                <strong>O(n) 1 lượt quét</strong>. Mọi phép gom giữ đủ 1.095 bản ghi đều ra chung một giá trị Max nên không phản ánh chất lượng phân cụm.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Center Transition Arrow */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/20 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.3)]">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        {/* Right 6 Cols: 2x2 Modernization Bento Grid */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-4 w-4" />
              Lộ trình Hiện đại hóa Kỹ thuật (4 Trụ cột)
            </span>
            <span className="font-mono text-[11px] text-slate-400">Future Work</span>
          </div>

          <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3.5">
            {UPGRADES.map((u, idx) => {
              const Icon = u.icon;
              return (
                <SpotlightCard key={u.title} accent={u.accent} className="p-4" delay={0.08 * (idx + 1)}>
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${u.iconCls}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300">
                        {u.badge}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-[14.5px] font-extrabold text-white">{u.title}</h3>
                      <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-300">{u.desc}</p>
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
