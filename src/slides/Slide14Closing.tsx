import React from 'react';
import { Award, CheckCircle2, Cpu, DatabaseZap, Gauge, Info, MessageSquareMore, ServerCrash } from 'lucide-react';
import { PROJECT_META, SlideMeta } from '../data/deckData';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { Reveal } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const FOUR_CRITIQUE_PILLARS = [
  {
    icon: ServerCrash,
    badge: '1. KIẾN TRÚC HADOOP',
    title: 'BufferedReader & Thiếu <Key, Value>',
    desc: 'Lạm dụng Java BufferedReader phá vỡ InputSplit của HDFS (dễ tràn RAM) và không đặc tả rõ cặp <Key, Value>, Shuffle/Sort hay Reducer gộp cụm.',
    accent: 'crimson' as const,
  },
  {
    icon: Cpu,
    badge: '2. BẢN CHẤT THUẬT TOÁN',
    title: 'Hierarchical O(N³) & Hybrid Logic',
    desc: 'k-means luôn gán 100% điểm (thiếu ngưỡng ngoại lai), còn Hierarchical O(N³)/O(N²) không song song hóa ma trận khoảng cách làm mất ý nghĩa Big Data.',
    accent: 'ember' as const,
  },
  {
    icon: Gauge,
    badge: '3. THƯỚC ĐO ĐÁNH GIÁ',
    title: 'Sai Chỉ số Học Không giám sát',
    desc: 'Dùng Precision/Recall/F-measure có giám sát mà không nêu Ground Truth (TP = 1.2, TPR ≠ Recall) thay vì Silhouette, DBI, Calinski–Harabasz, SSE.',
    accent: 'violet' as const,
  },
  {
    icon: DatabaseZap,
    badge: '4. TÁI LẬP & SCALABILITY',
    title: 'Thiếu Cấu hình & Biểu đồ Mở rộng',
    desc: 'Không công bố số node, phần cứng, GB/TB thật (thực tế ~100 KB trên 1 laptop) và bỏ qua hoàn toàn biểu đồ Execution Time, Speedup, Scale-up.',
    accent: 'cyan' as const,
  },
];

export const Slide14Closing: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-5 pt-6 text-[#0F172A]">
      <AmbientBackdrop theme="violet" />

      {/* Clean Top Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-300/70 pb-3">
        <div className="flex items-center gap-4">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-9 w-auto object-contain" />
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-mono text-[11px] font-extrabold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>TỔNG KẾT CHUYÊN ĐỀ &amp; THẢO LUẬN Q&amp;A</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono text-[11px] font-bold text-slate-700 shadow-sm">
            <Award className="h-3.5 w-3.5 text-orange-600" />
            {PROJECT_META.school}
          </span>
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-1 font-mono text-sm font-extrabold text-slate-900 shadow-sm">
            {String(slide.id).padStart(2, '0')}
            <span className="text-slate-400">/{totalSlides}</span>
          </span>
        </div>
      </header>

      {/* Center Closing Synthesis */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 py-3">
        <div className="flex items-center justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal delay={0.05}>
              <h1 className="font-display text-balance-vi text-[36px] font-extrabold leading-[1.14] tracking-tight text-gradient-editorial">
                Trân trọng cảm ơn Thầy/Cô &amp; Các bạn đã lắng nghe!
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-2 text-pretty-vi text-[14.5px] font-medium leading-snug text-slate-600">
                Tổng hợp <strong>4 nhóm phát hiện phản biện cốt lõi</strong> từ bài báo <strong className="text-slate-900">Sunil Kumar &amp; Maninder Singh (BDMA, 2019)</strong> — Rất mong nhận được các câu hỏi và ý kiến trao đổi.
              </p>
            </Reveal>
          </div>

          <SpotlightCard accent="violet" className="shrink-0 px-7 py-4 text-center" delay={0.1}>
            <MessageSquareMore className="mx-auto mb-1.5 h-9 w-9 text-violet-600" />
            <div className="font-display text-[19px] font-extrabold tracking-wide text-slate-900">
              HỎI ĐÁP &amp; Q&amp;A
            </div>
            <div className="mt-0.5 font-mono text-[11px] font-bold text-sky-700">
              Phân tích + Phản biện Độc lập
            </div>
          </SpotlightCard>
        </div>

        {/* 4 Rich Critique Synthesis Cards (2x2 Dense Balanced Grid) */}
        <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3.5">
          {FOUR_CRITIQUE_PILLARS.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SpotlightCard key={m.badge} accent={m.accent} className="p-4" delay={0.14 + idx * 0.05}>
                <div className="flex h-full flex-col justify-between gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                      {m.badge}
                    </span>
                    <Icon className="h-4 w-4 text-slate-600" />
                  </div>
                  <h3 className="font-display text-[15px] font-extrabold text-slate-900">{m.title}</h3>
                  <p className="text-pretty-vi text-[12px] leading-relaxed text-slate-600">{m.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Academic Takeaway Strip */}
        <div className="surface-card flex items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3 text-[12.5px] font-medium text-slate-700">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <Info className="h-4 w-4" />
            </div>
            <p className="text-pretty-vi">
              <strong className="text-slate-900">Thông điệp học thuật:</strong> Đọc bài báo khoa học không chỉ để nắm ý tưởng mới, mà còn phải kiểm chứng độc lập kiến trúc hệ thống, tính đúng đắn toán học, thước đo và khả năng mở rộng thực tế.
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-bold text-slate-700">
            DOI: {PROJECT_META.doi}
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-300/70 pt-2 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          Phím tắt: ← / → chuyển slide · G mở lưới · N ghi chú · P play/pause · F toàn màn hình
        </span>
        <span>{PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
