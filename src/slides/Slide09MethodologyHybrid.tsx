import React from 'react';
import { AlertOctagon, CheckCircle2, Code2, Cpu, GitMerge, ServerCrash, SlidersHorizontal } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { HybridPipeline25D } from '../remotion/compositions/HybridPipeline25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const HYBRID_STEPS: SimStep[] = [
  { id: 'b1', label: 'B1 Nạp NCDC', frame: 10, summary: 'Đọc 1.095 bản ghi qua Java Buffer', accentColor: '#0284C7' },
  { id: 'b2', label: 'B2 k-means', frame: 55, summary: 'Thu 5 tháng (444 bản ghi)', accentColor: '#0284C7' },
  { id: 'b3', label: 'B3 Kiểm tra', frame: 100, summary: 'Phát hiện thiếu 7 tháng', accentColor: '#7C3AED' },
  { id: 'b4', label: 'B4 Hierarchical', frame: 145, summary: 'Chạy tiếp thu 8 tháng (735)', accentColor: '#059669' },
  { id: 'b5', label: 'B5 HashMap', frame: 190, summary: 'Khử trùng T02 (−84) trong RAM', accentColor: '#EA580C' },
  { id: 'b6', label: 'B6 12 Cụm', frame: 235, summary: 'Đạt F₁ = 0.90 sau 11s', accentColor: '#059669' },
];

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
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top Interactive 6-Step Hybrid Walkthrough */}
        <InteractiveSimulationStage
          component={HybridPipeline25D}
          durationInFrames={270}
          compositionWidth={1180}
          compositionHeight={355}
          isPlaying={isPlaying}
          steps={HYBRID_STEPS}
          playerHeightClass="h-[268px]"
        />

        {/* Bottom 5/7 Bento Split */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          <SpotlightCard accent="emerald" className="col-span-5 p-3.5" delay={0.08}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                  <GitMerge className="h-4 w-4" />
                  Cơ chế Bổ trợ (Mục 4.2)
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {SYNERGIES.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-white px-3 py-1.5"
                  >
                    <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-700">{s.label}</span>
                    <span className="text-right text-[11.5px] text-slate-700">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="crimson" className="col-span-7 p-3.5" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                  <Cpu className="h-4 w-4" />
                  4 Lỗ hổng Kỹ thuật &amp; Tái lập Thực nghiệm
                </span>
                <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-700">
                  Non-reproducible
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {FLAWS.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.tag}
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200/80 bg-white p-2"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-[12px] font-extrabold text-slate-900">{f.tag}</div>
                        <div className="text-[11px] leading-snug text-slate-600">{f.desc}</div>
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
