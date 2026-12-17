import React from 'react';
import {
  AlertOctagon,
  ArrowDown,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Network,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard, SpotlightAccent } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const TAXONOMY: {
  refs: string;
  title: string;
  plainRole: string;
  icon: typeof Database;
  accent: SpotlightAccent;
  badgeColor: string;
}[] = [
  {
    refs: 'Nhóm [1–7]',
    title: 'Bối cảnh Big Data & Hadoop',
    plainRole: 'Giải thích vì sao RDBMS quá tải và cách Hadoop chia nhỏ dữ liệu xử lý song song.',
    icon: Database,
    accent: 'cyan',
    badgeColor: 'text-sky-800 bg-sky-100 border-sky-300',
  },
  {
    refs: 'Nhóm [8–14]',
    title: 'Tổng quan các họ Phân cụm',
    plainRole: 'Khảo sát phân cụm truyền thống trong y sinh, xử lý ảnh và dữ liệu không gian.',
    icon: Layers,
    accent: 'slate',
    badgeColor: 'text-indigo-800 bg-indigo-100 border-indigo-300',
  },
  {
    refs: 'Nhóm [15–17, 21]',
    title: 'Lý thuyết gốc k-means & Phân cấp',
    plainRole: 'Cơ chế chia cụm theo tâm (k-means) và gộp cây phân cấp Complete-link O(n²).',
    icon: GitBranch,
    accent: 'emerald',
    badgeColor: 'text-emerald-800 bg-emerald-100 border-emerald-300',
  },
  {
    refs: 'Nhóm [19–25]',
    title: 'Các thử nghiệm kết hợp & NCDC',
    plainRole: 'Các bài ghép thuật toán trên tập mẫu nhỏ và tài liệu mô tả chuẩn khí tượng NCDC.',
    icon: Network,
    accent: 'violet',
    badgeColor: 'text-violet-800 bg-violet-100 border-violet-300',
  },
];

const MISSING_BASELINES = [
  {
    icon: GitBranch,
    name: 'BIRCH (1996)',
    tag: 'Quét 1 lần · O(n)',
    whyMatters: 'Nén dữ liệu thành cây CF-Tree ngay trong RAM, khắc phục hoàn toàn lỗi tràn bộ nhớ O(n²) của Hierarchical.',
  },
  {
    icon: Zap,
    name: 'Bisecting k-means',
    tag: 'Có sẵn ở Spark MLlib',
    whyMatters: 'Chính là thuật toán lai "Phân cấp + k-means" chuẩn công nghiệp, chạy trên RAM nhanh gấp chục lần MapReduce.',
  },
  {
    icon: Cpu,
    name: 'Canopy + k-means',
    tag: 'Chuẩn Apache Mahout',
    whyMatters: 'Dùng vòng tròn thô (Canopy) ước lượng nhanh số cụm k trên Hadoop trước khi chạy k-means chính xác.',
  },
];

export const Slide03RelatedWorks: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: 2.5D Funnel of 25 References converging to [18] */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <div className="grid grid-cols-2 gap-3">
            {TAXONOMY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.refs} accent={item.accent} className="p-3.5" delay={idx * 0.05}>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold ${item.badgeColor}`}>
                      {item.refs}
                    </span>
                    <Icon className="h-4 w-4 text-slate-600" />
                  </div>
                  <h3 className="mt-2 font-display text-[14px] font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-pretty-vi text-[11.5px] leading-snug text-slate-600">
                    {item.plainRole}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] font-extrabold text-orange-700">
            <ArrowDown className="h-3.5 w-3.5" />
            <span>Hội tụ trực tiếp về công trình nền tảng gần nhất</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </div>

          {/* Direct Predecessor [18] */}
          <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.24}>
            <div className="flex h-full items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-orange-300 bg-orange-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-orange-900">
                    Tài liệu [18] · Tiền đề trực tiếp (2014)
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-700">
                    <Sparkles className="h-3.5 w-3.5 text-orange-600" /> Patil &amp; Nandedkar
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[15px] font-extrabold text-slate-900">
                  Khai phá dữ liệu thời tiết NCDC trên Hadoop MapReduce
                </h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-700">
                  Bài báo không tách mục Related Works riêng mà rải 25 tài liệu khắp bài; kế thừa trực tiếp bài toán trích nhiệt độ NCDC từ [18].
                </p>
              </div>
              <div className="keycap-3d flex shrink-0 flex-col items-center justify-center rounded-2xl border border-orange-300 border-b-orange-500 bg-white px-4 py-2.5">
                <span className="font-mono text-[25px] font-extrabold leading-none text-orange-600">
                  <AnimatedNumber value={25} />
                </span>
                <span className="mt-1 font-mono text-[10px] font-extrabold uppercase text-slate-600">
                  Tài liệu
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: 3 Famous Algorithms Omitted from Benchmark */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <SpotlightCard accent="crimson" className="p-3.5" delay={0.08}>
            <div className="flex items-center gap-2.5">
              <div className="keycap-3d flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-300 border-b-rose-500 bg-rose-50 text-rose-600">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-700">
                  Thiếu sót khi đối chứng
                </div>
                <div className="font-display text-[14.5px] font-extrabold text-slate-900">
                  3 Thuật toán Chuẩn Bị Bỏ Sót Không So Sánh
                </div>
              </div>
            </div>
          </SpotlightCard>

          {MISSING_BASELINES.map((b, idx) => {
            const Icon = b.icon;
            return (
              <SpotlightCard key={b.name} accent="slate" className="flex-1 p-3.5" delay={0.14 + idx * 0.06}>
                <div className="flex h-full flex-col justify-center">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-amber-600" />
                      <span className="font-display text-[14.5px] font-extrabold text-slate-900">{b.name}</span>
                    </div>
                    <span className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-amber-800">
                      {b.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-pretty-vi text-[12px] leading-snug text-slate-600">{b.whyMatters}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
