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
import { SpotlightCard, SpotlightAccent } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const TAXONOMY: {
  refs: string;
  title: string;
  plainRole: string;
  detail: string;
  icon: typeof Database;
  accent: SpotlightAccent;
  badgeColor: string;
}[] = [
  {
    refs: 'Nhóm [1–7]',
    title: 'Bối cảnh Big Data & Kiến trúc Hadoop',
    plainRole: 'Tổng quan 5V của Big Data, giới hạn mở rộng dọc của RDBMS và cơ chế HDFS + MapReduce.',
    detail: 'Làm cơ sở biện minh cho nhu cầu chuyển dịch sang hạ tầng tính toán phân tán.',
    icon: Database,
    accent: 'cyan',
    badgeColor: 'text-sky-800 bg-sky-100 border-sky-200',
  },
  {
    refs: 'Nhóm [8–14]',
    title: 'Phân loại các họ Phân cụm Kinh điển',
    plainRole: 'Khảo sát Partitioning, Hierarchical, Density-based và Grid-based trên dữ liệu y sinh, ảnh.',
    detail: 'Chỉ ra chưa có thuật toán đơn lẻ nào tối ưu đồng thời cả tốc độ lẫn hình dạng cụm.',
    icon: Layers,
    accent: 'slate',
    badgeColor: 'text-indigo-800 bg-indigo-100 border-indigo-200',
  },
  {
    refs: 'Nhóm [15–17, 21]',
    title: 'Cơ sở k-means & Phân cụm Phân cấp',
    plainRole: 'Trình bày thuật toán chia tâm Lloyd k-means và chiến lược gộp cây Complete-link.',
    detail: 'Nêu rõ sự đánh đổi giữa tốc độ tuyến tính của k-means với độ linh hoạt của cây phân cấp.',
    icon: GitBranch,
    accent: 'emerald',
    badgeColor: 'text-emerald-800 bg-emerald-100 border-emerald-200',
  },
  {
    refs: 'Nhóm [19–25]',
    title: 'Thử nghiệm kết hợp & Dữ liệu NCDC',
    plainRole: 'Các đề xuất lai hóa trên tập dữ liệu cỡ nhỏ và tài liệu mô tả chuẩn bản ghi khí tượng NCDC.',
    detail: 'Cung cấp bối cảnh cho việc chọn bộ dữ liệu thời tiết năm 1907 và quy trình thử nghiệm.',
    icon: Network,
    accent: 'violet',
    badgeColor: 'text-violet-800 bg-violet-100 border-violet-200',
  },
];

const MISSING_BASELINES = [
  {
    icon: GitBranch,
    name: 'BIRCH (Zhang et al., 1996)',
    tag: 'Quét 1 lần · O(N)',
    whyMatters:
      'Nén dữ liệu thành cây đặc trưng CF-Tree ngay trong RAM rồi mới phân cụm toàn cục — triệt tiêu hoàn toàn điểm nghẽn tràn bộ nhớ O(N²) của Hierarchical truyền thống.',
  },
  {
    icon: Zap,
    name: 'Bisecting k-means (Spark MLlib)',
    tag: 'Chuẩn lai phân tán',
    whyMatters:
      'Thuật toán lai “Phân cấp tách đôi + k-means” chuẩn công nghiệp, hỗ trợ tính toán lặp trực tiếp trên bộ nhớ RAM phân tán nhanh gấp hàng chục lần MapReduce.',
  },
  {
    icon: Cpu,
    name: 'Canopy + k-means (Apache Mahout)',
    tag: 'Tiền xử lý trên Hadoop',
    whyMatters:
      'Dùng hai ngưỡng khoảng cách rẻ tiền (T₁, T₂) khoanh vùng cụm thô (Canopy) ngay trên Hadoop để tự ước lượng số cụm k trước khi chạy k-means chính xác.',
  },
];

export const Slide03RelatedWorks: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: Rich 25-Reference Taxonomy converging to [18] */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <div className="grid flex-1 grid-cols-2 gap-3">
            {TAXONOMY.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.refs} accent={item.accent} className="p-3.5" delay={idx * 0.05}>
                  <div className="flex h-full flex-col justify-between gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-extrabold ${item.badgeColor}`}>
                        {item.refs}
                      </span>
                      <Icon className="h-4 w-4 shrink-0 text-slate-500" />
                    </div>
                    <h3 className="font-display text-[13.5px] font-extrabold leading-snug text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-pretty-vi text-[11.5px] leading-relaxed text-slate-700">{item.plainRole}</p>
                    <p className="text-pretty-vi text-[11px] font-medium leading-snug text-slate-500">
                      → {item.detail}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] font-extrabold text-orange-700">
            <ArrowDown className="h-3.5 w-3.5" />
            <span>Hội tụ trực tiếp về công trình tiền đề gần nhất trên Hadoop MapReduce</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </div>

          {/* Direct Predecessor [18] */}
          <SpotlightCard accent="ember" className="p-4" delay={0.2}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-orange-200 bg-orange-100 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-orange-900">
                    Tài liệu [18] · Tiền đề trực tiếp (2014)
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-slate-700">
                    <Sparkles className="h-3.5 w-3.5 text-orange-600" /> Patil &amp; Nandedkar
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[14.5px] font-extrabold text-slate-900">
                  Khai phá dữ liệu thời tiết NCDC trên Hadoop MapReduce
                </h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-relaxed text-slate-700">
                  Bài báo không có mục <em>Related Works</em> riêng mà rải 25 trích dẫn vào Mục 1, 2 và 4; kế thừa trực tiếp cấu trúc đọc bản ghi NCDC và mục tiêu rút nhiệt độ cực đại từ [18].
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 5 Cols: 3 Classic Hybrid Algorithms Omitted */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <SpotlightCard accent="crimson" className="p-3.5" delay={0.08}>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <AlertOctagon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-700">
                  Khoảng trống đối chứng học thuật
                </div>
                <div className="font-display text-[14.5px] font-extrabold leading-snug text-slate-900">
                  3 Chuẩn mực Lai hóa bị Bỏ qua hoàn toàn
                </div>
              </div>
            </div>
          </SpotlightCard>

          {MISSING_BASELINES.map((b, idx) => {
            const Icon = b.icon;
            return (
              <SpotlightCard key={b.name} accent="slate" className="flex-1 p-3.5" delay={0.14 + idx * 0.05}>
                <div className="flex h-full flex-col justify-center gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0 text-amber-600" />
                      <span className="font-display text-[14px] font-extrabold text-slate-900">{b.name}</span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-800">
                      {b.tag}
                    </span>
                  </div>
                  <p className="text-pretty-vi text-[12px] leading-relaxed text-slate-600">{b.whyMatters}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
