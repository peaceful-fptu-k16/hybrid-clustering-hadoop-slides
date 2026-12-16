import React from 'react';
import { Award, CheckCircle2, Cpu, DatabaseZap, MessageSquareMore, ShieldAlert, Sparkles } from 'lucide-react';
import { PROJECT_META, SlideMeta, TEAM_MEMBERS } from '../data/deckData';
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
    <div className="obsidian-canvas relative flex h-full w-full flex-col justify-between overflow-hidden px-11 pb-6 pt-7 text-slate-100">
      <AmbientBackdrop theme="violet" />

      {/* Top Editorial Bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-white/95 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/50">
            <img src="/assets/fsb-logo.png" alt="FSB Logo" className="h-8 w-auto object-contain" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 font-mono text-[11px] font-bold text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>Q&amp;A SESSION · OPEN FOR DISCUSSION</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-[11px] font-bold text-slate-300">
            <Award className="h-3.5 w-3.5 text-orange-400" />
            {PROJECT_META.school}
          </span>
          <span className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-sm font-bold text-white">
            {String(slide.id).padStart(2, '0')}
            <span className="text-slate-500">/{totalSlides}</span>
          </span>
        </div>
      </header>

      {/* Center Hero Headline */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-5 py-3">
        <div className="flex items-center justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal delay={0.04}>
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tổng kết Chuyên đề Khoa học</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-balance-vi text-[40px] font-extrabold leading-[1.12] tracking-tight text-gradient-hero">
                Trân trọng cảm ơn Thầy/Cô &amp; Các bạn đã lắng nghe!
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-2.5 text-pretty-vi text-[15px] text-slate-300">
                Bài phân tích &amp; phản biện <strong className="text-white">Kumar &amp; Singh (BDMA, 2019)</strong> — Nhóm sẵn sàng trao đổi và giải đáp mọi câu hỏi thảo luận.
              </p>
            </Reveal>
          </div>

          <SpotlightCard accent="violet" className="shrink-0 px-8 py-6 text-center" delay={0.14}>
            <MessageSquareMore className="mx-auto mb-2 h-11 w-11 text-violet-300" />
            <div className="font-display text-[22px] font-extrabold tracking-wide text-white">
              THẢO LUẬN
            </div>
            <div className="mt-1 font-mono text-xs font-bold text-cyan-300">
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
                  <span className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-200">
                    {m.badge}
                  </span>
                  <Icon className="h-4 w-4 text-slate-300" />
                </div>
                <h3 className="mt-2 font-display text-[15.5px] font-extrabold text-white">{m.title}</h3>
                <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-300">{m.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Presenter Roster Dock */}
        <div className="grid grid-cols-3 gap-4">
          {TEAM_MEMBERS.map((m) => (
            <div
              key={m.name}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080F20]/85 px-4 py-3 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: m.accent, boxShadow: `0 0 10px ${m.accent}` }}
                />
                <div>
                  <div className="font-display text-[14px] font-extrabold text-white">{m.name}</div>
                  <div className="text-[11px] text-slate-400">{m.role}</div>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10.5px] font-bold text-slate-200">
                {m.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5 text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Phím tắt: ← / → chuyển slide · G mở lưới · N ghi chú · P play/pause · F toàn màn hình
        </span>
        <span>{PROJECT_META.locationYear}</span>
      </footer>
    </div>
  );
};
