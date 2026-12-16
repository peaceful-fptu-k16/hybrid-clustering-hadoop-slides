import React from 'react';
import {
  AlertOctagon,
  BookOpen,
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
  desc: string;
  icon: typeof BookOpen;
  accent: SpotlightAccent;
  badgeColor: string;
}[] = [
  {
    refs: '[1–7]',
    title: 'Khai phá Big Data & Hadoop',
    desc: 'Quá tải RDBMS trước dữ liệu lớn và kiến trúc MapReduce tổng quát.',
    icon: Database,
    accent: 'cyan',
    badgeColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
  },
  {
    refs: '[8–14]',
    title: 'Khảo sát Phân cụm & Ứng dụng',
    desc: 'Phân loại thuật toán kinh điển, y sinh, dữ liệu không gian & ảnh.',
    icon: Layers,
    accent: 'slate',
    badgeColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
  },
  {
    refs: '[15–17, 21]',
    title: 'k-means & Hierarchical',
    desc: 'Tài liệu nền tảng về k-means, biến thể phân hoạch và liên kết cụm.',
    icon: GitBranch,
    accent: 'emerald',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  },
  {
    refs: '[19–25]',
    title: 'Nghiên cứu lai hóa trước đây',
    desc: 'Kết hợp giữa các họ thuật toán hoặc chạy trên bộ dữ liệu mẫu nhỏ.',
    icon: Network,
    accent: 'violet',
    badgeColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
  },
];

const MISSING_BASELINES = [
  {
    icon: GitBranch,
    name: 'BIRCH (1996)',
    tag: 'CF-Tree · O(n)',
    desc: 'Tóm tắt điểm qua cây CF-Tree rồi gom cụm phân cấp — tiền bối kinh điển không cần ma trận O(n²).',
  },
  {
    icon: Zap,
    name: 'Bisecting k-means',
    tag: 'Spark MLlib Chuẩn',
    desc: 'Kết hợp chia đôi phân cấp và k-means chạy phân tán thực thụ trên Spark thay vì MapReduce đĩa cứng.',
  },
  {
    icon: Cpu,
    name: 'Canopy + k-means',
    tag: 'Hadoop Mahout',
    desc: 'Khử sớm k bằng các Canopy thô trước bước gán cụm chính xác — chuẩn mực trên Hadoop thời kỳ đầu.',
  },
];

export const Slide03RelatedWorks: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: 25 Refs Taxonomy Bento + [18] Spotlight */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3.5">
          <div className="grid grid-cols-2 gap-3.5">
            {TAXONOMY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.refs} accent={item.accent} className="p-4" delay={idx * 0.06}>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${item.badgeColor}`}>
                      {item.refs}
                    </span>
                    <Icon className="h-4 w-4 text-slate-300" />
                  </div>
                  <h3 className="mt-2 font-display text-[14.5px] font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-300">{item.desc}</p>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Highlighted [18] Direct Baseline */}
          <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.28}>
            <div className="flex h-full items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-orange-500/20 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-orange-300 ring-1 ring-orange-400/35">
                    [18] Tiền đề trực tiếp · 2014
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-300">
                    <Sparkles className="h-3.5 w-3.5 text-orange-400" /> Patil &amp; Nandedkar
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[15.5px] font-extrabold text-white">
                  Xử lý dữ liệu NCDC Hadoop trước bài báo
                </h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-300">
                  Bài báo trích dẫn rải rác [1–25] thay vì tách mục Related Works riêng, kế thừa trực tiếp bài toán thời tiết từ [18] nhưng chưa chuẩn hóa đối chứng.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-orange-400/30 bg-orange-500/10 px-4 py-3">
                <span className="font-mono text-[26px] font-extrabold leading-none text-orange-300">
                  <AnimatedNumber value={25} />
                </span>
                <span className="mt-1 font-mono text-[10px] font-bold uppercase text-slate-300">
                  Trích dẫn
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: Missing Literature Gaps */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <SpotlightCard accent="crimson" className="p-3.5" delay={0.1}>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-300">
                  Khoảng trống Phản biện
                </div>
                <div className="font-display text-[14.5px] font-extrabold text-white">
                  3 Baseline Kinh điển Bị Bỏ Sót
                </div>
              </div>
            </div>
          </SpotlightCard>

          {MISSING_BASELINES.map((b, idx) => {
            const Icon = b.icon;
            return (
              <SpotlightCard key={b.name} accent="slate" className="flex-1 p-4" delay={0.16 + idx * 0.06}>
                <div className="flex h-full flex-col justify-center">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-amber-300" />
                      <span className="font-display text-[14.5px] font-extrabold text-white">{b.name}</span>
                    </div>
                    <span className="rounded-md border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[10.5px] font-bold text-amber-200">
                      {b.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-pretty-vi text-[12px] leading-snug text-slate-300">{b.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
