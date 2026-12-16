import React from 'react';
import { Player } from '@remotion/player';
import { AlertOctagon, CheckCircle2, Code2, Cpu, GitMerge, ServerCrash, SlidersHorizontal } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { HybridPipeline25D } from '../remotion/compositions/HybridPipeline25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const SYNERGIES = [
  { label: 'Pha 1 · k-means', text: 'Gom nhanh 5 tháng (<31 ngày) theo cụm lồi.' },
  { label: 'Pha 2 · Hierarchical', text: 'Xử lý nốt phần còn lại, bỏ qua pass k-means cũ.' },
  { label: 'Pha 3 · HashMap', text: 'Loại trùng tháng 02-1907 để đủ 12 tháng.' },
];

const FLAWS = [
  {
    icon: Code2,
    tag: 'Thiếu Pseudocode',
    desc: 'Chỉ mô tả bằng 6 câu văn xuôi, thiếu hàm khoảng cách và linkage.',
  },
  {
    icon: SlidersHorizontal,
    tag: 'Mờ tham số k',
    desc: 'Không nêu giá trị k khởi tạo lẫn điều kiện dừng Bước 4.',
  },
  {
    icon: ServerCrash,
    tag: 'Local Java RAM',
    desc: 'Dùng BufferedReader + HashMap nội bộ thay vì phân tán HDFS.',
  },
  {
    icon: AlertOctagon,
    tag: 'Giả định sai sót điểm',
    desc: 'Cho rằng k-means sót điểm nên gọi Hierarchical nối đuôi.',
  },
];

export const Slide09MethodologyHybrid: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3.5">
        {/* Top Pipeline Telemetry */}
        <div className="telemetry-stage-frame overflow-hidden p-1.5">
          <div className="h-[304px] w-full">
            <Player
              component={HybridPipeline25D}
              durationInFrames={270}
              compositionWidth={1180}
              compositionHeight={355}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Bottom 5/7 Bento Split */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Left 5 Cols: Synergy Highlights */}
          <SpotlightCard accent="emerald" className="col-span-5 p-4" delay={0.08}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                  <GitMerge className="h-4 w-4" />
                  Cơ chế Bổ trợ (Mục 4.2)
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {SYNERGIES.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-black/30 px-3 py-2"
                  >
                    <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-300">{s.label}</span>
                    <span className="text-right text-[11.5px] text-slate-200">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Right 7 Cols: 2x2 Engineering Flaws Grid */}
          <SpotlightCard accent="crimson" className="col-span-7 p-4" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-rose-300">
                  <Cpu className="h-4 w-4" />
                  4 Lỗ hổng Kỹ thuật &amp; Tái lập Thực nghiệm
                </span>
                <span className="rounded-md bg-rose-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-200">
                  Non-reproducible
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {FLAWS.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.tag}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-black/30 p-2.5"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/20 text-rose-300">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-[12.5px] font-extrabold text-white">{f.tag}</div>
                        <div className="text-[11px] leading-snug text-slate-300">{f.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
