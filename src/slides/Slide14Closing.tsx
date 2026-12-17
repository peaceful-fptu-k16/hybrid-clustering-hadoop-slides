import React from 'react';
import { Award, CheckCircle2, Cpu, DatabaseZap, Info, MessageSquareMore, ShieldAlert, Sparkles } from 'lucide-react';
import { PROJECT_META, SlideMeta } from '../data/deckData';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { AnimatedNumber, Reveal } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const CORE_MESSAGES = [
  {
    icon: Cpu,
    badge: '1. Ý TƯỞNG GỐC',
    title: 'Kết hợp Nhanh + Linh hoạt',
    desc: 'Ghép tốc độ của k-means với khả năng gom mở rộng của Hierarchical trên Hadoop.',
    accent: 'cyan' as const,
  },
  {
    icon: DatabaseZap,
    badge: '2. SỰ THẬT DỮ LIỆU',
    title: '1.095 Dòng (~100 KB)',
    desc: 'Thực nghiệm mới dừng ở phép gộp 12 tháng năm 1907 trên 1 laptop đơn nút.',
    accent: 'ember' as const,
  },
  {
    icon: ShieldAlert,
    badge: '3. BÀI HỌC KHOA HỌC',
    title: 'Kiểm chứng Số liệu & Công thức',
    desc: 'Phát hiện lỗi offset Table 1, công thức đếm tháng và 3 lỗi toán học ở Table 2.',
    accent: 'emerald' as const,
  },
];

export const Slide14Closing: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-5 pt-6 text-[#0F172A]">
      <AmbientBackdrop theme="violet" />

      {/* Top 2.5D Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-300/75 pb-3">
        <div className="flex items-center gap-4">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-9 w-auto object-contain" />
          <div className="keycap-3d flex items-center gap-2 rounded-full border border-emerald-300 border-b-emerald-500 bg-emerald-50 px-3.5 py-1 font-mono text-[11px] font-extrabold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>PHẦN HỎI ĐÁP &amp; THẢO LUẬN HỌC THUẬT</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="keycap-3d inline-flex items-center gap-1.5 rounded-full border border-slate-300 border-b-slate-400 bg-white px-3.5 py-1 font-mono text-[11px] font-extrabold text-slate-800">
            <Award className="h-3.5 w-3.5 text-orange-600" />
            {PROJECT_META.school}
          </span>
          <span className="keycap-3d rounded-xl border border-slate-300 border-b-slate-400 bg-white px-3 py-1 font-mono text-sm font-extrabold text-slate-900">
            {String(slide.id).padStart(2, '0')}
            <span className="text-slate-400">/{totalSlides}</span>
          </span>
        </div>
      </header>

      {/* Center Closing Showcase */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 py-2">
        <div className="flex items-center justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal delay={0.04}>
              <div className="keycap-3d mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet-300 border-b-violet-500 bg-violet-50 px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-violet-800">
                <Sparkles className="h-3.5 w-3.5 text-violet-600" />
                <span>Đúc kết 3 Giá trị Cốt lõi Từ Chuyên đề</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-balance-vi text-[39px] font-extrabold leading-[1.12] tracking-tight text-gradient-editorial">
                Trân trọng cảm ơn Thầy/Cô &amp; Các bạn đã lắng nghe!
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-2 text-pretty-vi text-[15px] font-medium text-slate-600">
                Báo cáo phân tích &amp; phản biện <strong className="text-slate-900">Kumar &amp; Singh (BDMA, 2019)</strong> — Rất mong nhận được câu hỏi và góc nhìn trao đổi.
              </p>
            </Reveal>
          </div>

          <SpotlightCard accent="violet" className="shrink-0 px-8 py-6 text-center" delay={0.14}>
            <MessageSquareMore className="mx-auto mb-2 h-11 w-11 text-violet-600" />
            <div className="font-display text-[22px] font-extrabold tracking-wide text-slate-900">
              THẢO LUẬN
            </div>
            <div className="mt-1 font-mono text-xs font-extrabold text-sky-700">
              <AnimatedNumber value={14} /> SLIDES · Q&amp;A
            </div>
          </SpotlightCard>
        </div>

        {/* 3 Sculpted 2.5D Takeaway Cards */}
        <div className="grid grid-cols-3 gap-4">
          {CORE_MESSAGES.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SpotlightCard key={m.title} accent={m.accent} className="p-4" delay={0.18 + idx * 0.06}>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-slate-800">
                    {m.badge}
                  </span>
                  <Icon className="h-4 w-4 text-slate-700" />
                </div>
                <h3 className="mt-2 font-display text-[15.5px] font-extrabold text-slate-900">{m.title}</h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-600">{m.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Methodological Takeaway Callout */}
        <div className="surface-card flex items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
            <div className="keycap-3d flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300 border-b-sky-500 bg-sky-50 text-sky-600">
              <Info className="h-4 w-4" />
            </div>
            <span>
              <strong className="text-slate-900">Thông điệp học thuật:</strong> Đọc bài báo khoa học không chỉ để nắm ý tưởng mới, mà còn phải kiểm chứng độc lập dữ liệu gốc, công thức và tính tái lập thực nghiệm.
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 font-mono text-[11px] font-extrabold text-slate-700">
            DOI: {PROJECT_META.doi}
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-300/75 pt-2 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          Phím tắt: ← / → chuyển slide · G mở lưới · N ghi chú · P play/pause · F toàn màn hình
        </span>
        <span>{PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
