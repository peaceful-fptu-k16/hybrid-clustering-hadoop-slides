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
    badge: 'Khung 9 Phần · 25 Refs',
    title: 'Phân tích Hệ thống Toàn diện',
    desc: 'Bóc tách tường minh động lực lai hóa, kiến trúc MapReduce & lý thuyết gốc.',
    accent: 'cyan' as const,
  },
  {
    icon: DatabaseZap,
    badge: '1.095 Bản ghi ≈ 100 KB',
    title: 'Giải mã Quy mô Thực nghiệm',
    desc: 'Chứng minh phép hợp 12 tháng & khử trùng tháng 02-1907 bằng HashMap.',
    accent: 'ember' as const,
  },
  {
    icon: ShieldAlert,
    badge: 'Table 1 & 2 · Spark MLlib',
    title: 'Kiểm toán Định lượng Nghiêm ngặt',
    desc: 'Chỉ rõ lỗi offset, TP = 1.2, TPR ≠ Recall và đề xuất lộ trình nâng cấp.',
    accent: 'emerald' as const,
  },
];

export const Slide14Closing: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <div className="porcelain-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-6 pt-7 text-[#0F172A]">
      <AmbientBackdrop theme="violet" />

      {/* Top Editorial Bar (Zero Presenter Names) */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-900/10 pb-3.5">
        <div className="flex items-center gap-4">
          <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-9 w-auto object-contain" />
          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-mono text-[11px] font-bold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Q&amp;A SESSION · OPEN FOR DISCUSSION</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono text-[11px] font-bold text-slate-700 shadow-sm">
            <Award className="h-3.5 w-3.5 text-orange-600" />
            {PROJECT_META.school}
          </span>
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-1 font-mono text-sm font-bold text-slate-900 shadow-sm">
            {String(slide.id).padStart(2, '0')}
            <span className="text-slate-400">/{totalSlides}</span>
          </span>
        </div>
      </header>

      {/* Center Editorial Closing */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 py-3">
        <div className="flex items-center justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal delay={0.04}>
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-violet-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tổng kết Chuyên đề Khoa học</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-balance-vi text-[40px] font-extrabold leading-[1.12] tracking-tight text-gradient-editorial">
                Trân trọng cảm ơn Thầy/Cô &amp; Các bạn đã lắng nghe!
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-2.5 text-pretty-vi text-[15px] text-slate-600">
                Bài phân tích &amp; phản biện <strong className="text-slate-900">Kumar &amp; Singh (BDMA, 2019)</strong> — Sẵn sàng trao đổi và giải đáp mọi câu hỏi thảo luận chuyên sâu.
              </p>
            </Reveal>
          </div>

          <SpotlightCard accent="violet" className="shrink-0 px-8 py-6 text-center" delay={0.14}>
            <MessageSquareMore className="mx-auto mb-2 h-11 w-11 text-violet-600" />
            <div className="font-display text-[22px] font-extrabold tracking-wide text-slate-900">
              THẢO LUẬN
            </div>
            <div className="mt-1 font-mono text-xs font-bold text-sky-700">
              <AnimatedNumber value={14} /> SLIDES · Q&amp;A
            </div>
          </SpotlightCard>
        </div>

        {/* 3 Core Synthesis Cards */}
        <div className="grid grid-cols-3 gap-4">
          {CORE_MESSAGES.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SpotlightCard key={m.title} accent={m.accent} className="p-4" delay={0.18 + idx * 0.06}>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-700">
                    {m.badge}
                  </span>
                  <Icon className="h-4 w-4 text-slate-600" />
                </div>
                <h3 className="mt-2 font-display text-[15.5px] font-extrabold text-slate-900">{m.title}</h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-600">{m.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Clean Methodological Takeaway Callout (Zero Presenter Names) */}
        <div className="surface-card flex items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Info className="h-4 w-4" />
            </div>
            <span>
              <strong className="text-slate-900">Thông điệp cốt lõi:</strong> Luôn kiểm chứng quy mô dữ liệu thực và tính nhất quán toán học trước khi kế thừa hoặc trích dẫn kết quả thực nghiệm khoa học.
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-bold text-slate-700">
            DOI: {PROJECT_META.doi}
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between border-t border-slate-900/10 pt-2.5 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5 text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Phím tắt: ← / → chuyển slide · G mở lưới · N ghi chú · P play/pause · F toàn màn hình
        </span>
        <span>{PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
