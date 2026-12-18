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
    badge: '1. KIẾN TRÚC HADOOP MAPREDUCE',
    title: 'Lạm dụng BufferedReader & Thiếu <Key, Value>',
    flaw: 'Đọc tệp bằng Java BufferedReader phá vỡ cơ chế InputSplit của HDFS (dễ tràn RAM) và không đặc tả cặp <Key, Value>, Shuffle/Sort hay Reducer gộp cụm.',
    fix: 'Dùng InputFormat chuẩn hoặc chuyển sang Apache Spark MLlib xử lý phân tán trong RAM.',
    accent: 'crimson' as const,
    iconBg: 'bg-rose-100 text-rose-700',
    badgeText: 'text-rose-800',
  },
  {
    icon: Cpu,
    badge: '2. BẢN CHẤT THUẬT TOÁN & ĐỘ PHỨC TẠP',
    title: 'Hierarchical O(N³) & Lỗ hổng Hybrid Logic',
    flaw: 'k-means luôn gán 100% điểm (thiếu ngưỡng ngoại lai), còn Hierarchical O(N³)/O(N²) không song song hóa ma trận khoảng cách nên mất ý nghĩa Big Data.',
    fix: 'Thay bằng Bisecting k-means / BIRCH tuyến tính hoặc định nghĩa rõ ngưỡng outlier threshold.',
    accent: 'ember' as const,
    iconBg: 'bg-orange-100 text-orange-700',
    badgeText: 'text-orange-800',
  },
  {
    icon: Gauge,
    badge: '3. THƯỚC ĐO ĐÁNH GIÁ KHÔNG GIÁM SÁT',
    title: 'Sai Chỉ số Học Không giám sát & Lỗi Bảng 2',
    flaw: 'Dùng Precision/Recall/F-measure có giám sát mà không có Ground Truth — kéo theo TP rate = 1.2 > 1.0 và TPR lệch hoàn toàn so với Recall.',
    fix: 'Áp dụng chuẩn Silhouette Score, Davies–Bouldin (DBI), Calinski–Harabasz và tổng sai số SSE.',
    accent: 'violet' as const,
    iconBg: 'bg-violet-100 text-violet-700',
    badgeText: 'text-violet-800',
  },
  {
    icon: DatabaseZap,
    badge: '4. TÁI LẬP THỰC NGHIỆM & SCALABILITY',
    title: 'Thiếu Cấu hình Cluster & Biểu đồ Mở rộng',
    flaw: 'Không công bố số node, phần cứng, GB/TB thật (thực tế chỉ ~100 KB trên 1 laptop) và bỏ qua hoàn toàn biểu đồ Execution Time, Speedup, Scale-up.',
    fix: 'Kiểm thử đa GB/TB trên cụm nhiều node và công bố đầy đủ đường cong Speedup / Scale-up.',
    accent: 'cyan' as const,
    iconBg: 'bg-sky-100 text-sky-700',
    badgeText: 'text-sky-800',
  },
];

export const Slide14Closing: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-8 pb-3.5 pt-4 text-[#0F172A]">
      <AmbientBackdrop theme="violet" />

      {/* Clean Compact Top Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-300/75 pb-2.5">
        <div className="flex items-center gap-3.5">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-8 w-auto object-contain" />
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
          <span className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[15px] font-extrabold text-slate-900 shadow-sm">
            {String(slide.id).padStart(2, '0')}
            <span className="text-[11px] text-slate-400">/{totalSlides}</span>
          </span>
        </div>
      </header>

      {/* Center Closing Synthesis */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 py-2.5">
        <div className="flex items-center justify-between gap-5">
          <div className="min-w-0 flex-1">
            <Reveal delay={0.05}>
              <h1 className="font-display text-balance-vi text-[33px] font-extrabold leading-[1.12] tracking-tight text-gradient-editorial">
                Trân trọng cảm ơn Thầy/Cô &amp; Các bạn đã lắng nghe!
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-1.5 text-pretty-vi text-[14px] font-medium leading-snug text-slate-600">
                Tổng hợp <strong>4 trụ cột phản biện chuyên sâu</strong> cho bài báo <strong className="text-slate-900">Sunil Kumar &amp; Maninder Singh (BDMA, 2019)</strong> — Rất mong nhận được các câu hỏi và góp ý trao đổi.
              </p>
            </Reveal>
          </div>

          <SpotlightCard accent="violet" className="shrink-0 px-6 py-3 text-center" delay={0.1}>
            <div className="flex items-center gap-3">
              <MessageSquareMore className="h-8 w-8 shrink-0 text-violet-600" />
              <div className="text-left">
                <div className="font-display text-[18px] font-extrabold leading-tight tracking-wide text-slate-900">
                  HỎI ĐÁP &amp; Q&amp;A
                </div>
                <div className="font-mono text-[11px] font-bold text-sky-700">
                  Phân tích + Phản biện Độc lập
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* 4 Rich Executive Synthesis Cards (2x2 Dense Balanced Grid — Zero Hollow Voids) */}
        <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3.5">
          {FOUR_CRITIQUE_PILLARS.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SpotlightCard key={m.badge} accent={m.accent} className="p-4" delay={0.14 + idx * 0.05}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <span className={`font-mono text-[11.5px] font-extrabold uppercase tracking-wider ${m.badgeText}`}>
                      {m.badge}
                    </span>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${m.iconBg}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-[16px] font-extrabold leading-snug text-slate-900">{m.title}</h3>
                  <ul className="space-y-1.5 text-pretty-vi text-[12.8px] leading-snug text-slate-700">
                    <li>
                      • <strong className="text-slate-900">Phát hiện lỗi:</strong> {m.flaw}
                    </li>
                    <li>
                      • <strong className="text-emerald-800">Khuyến nghị:</strong> {m.fix}
                    </li>
                  </ul>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Academic Takeaway Strip */}
        <div className="surface-card flex items-center justify-between gap-4 px-4 py-2.5">
          <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <Info className="h-4 w-4" />
            </div>
            <p className="text-pretty-vi">
              <strong className="text-slate-900">Thông điệp học thuật:</strong> Đọc bài báo khoa học không chỉ để nắm ý tưởng, mà còn phải kiểm chứng độc lập kiến trúc hệ thống, tính đúng đắn toán học, thước đo và khả năng mở rộng thực tế.
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11.5px] font-bold text-slate-700">
            DOI: {PROJECT_META.doi}
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-900/10 pt-2 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          Phím tắt: ← / → chuyển slide · G mở lưới · N ghi chú · P play/pause · F toàn màn hình
        </span>
        <span>{PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
