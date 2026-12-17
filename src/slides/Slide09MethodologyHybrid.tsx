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
  { id: 'b1', label: 'B1 Đọc tệp', frame: 10, summary: 'Đọc 1.095 dòng qua bộ đệm Java Buffer', accentColor: '#0284C7' },
  { id: 'b2', label: 'B2 k-means', frame: 55, summary: 'Gom đợt đầu được 5 tháng (444 dòng)', accentColor: '#0284C7' },
  { id: 'b3', label: 'B3 Kiểm tra', frame: 100, summary: 'Chưa đủ 12 tháng → Kích hoạt nhánh bổ sung', accentColor: '#7C3AED' },
  { id: 'b4', label: 'B4 Hierarchical', frame: 145, summary: 'Gom tiếp được 8 tháng (bỏ qua lượt k-means)', accentColor: '#059669' },
  { id: 'b5', label: 'B5 Lọc HashMap', frame: 190, summary: 'Xóa bản sao Tháng 02 bị trùng (−84 dòng)', accentColor: '#EA580C' },
  { id: 'b6', label: 'B6 Hoàn tất', frame: 235, summary: 'Đủ 12/12 tháng · F₁ = 0.90 sau 11 giây', accentColor: '#059669' },
];

const SYNERGIES = [
  { label: 'Đợt 1 · k-means', text: 'Gom nhanh nhóm dễ trước (5 tháng ngắn < 31 ngày).' },
  { label: 'Đợt 2 · Hierarchical', text: 'Quét phần còn lại (bỏ qua lượt cũ để đỡ tốn công).' },
  { label: 'Đợt 3 · HashMap', text: 'Gộp 2 đợt và lọc sạch 84 dòng Tháng 02 bị lặp.' },
];

const FLAWS = [
  {
    icon: Code2,
    tag: 'Không có Mã giả (Pseudocode)',
    desc: 'Chỉ viết 6 câu mô tả bằng lời, không có công thức đo khoảng cách.',
  },
  {
    icon: SlidersHorizontal,
    tag: 'Giấu toàn bộ tham số',
    desc: 'Không cho biết chọn k bằng bao nhiêu hay ngưỡng dừng ở Bước 3.',
  },
  {
    icon: ServerCrash,
    tag: 'Nghẽn RAM cục bộ',
    desc: 'Đọc bằng Java Buffer & nhét vào 1 HashMap sẽ tràn RAM nếu gặp dữ liệu TB.',
  },
  {
    icon: AlertOctagon,
    tag: 'Chưa phải MapReduce lặp',
    desc: 'Chỉ ghép đầu ra 2 thuật toán, chưa phân tán vòng lặp lên HDFS.',
  },
];

export const Slide09MethodologyHybrid: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top 2.5D Interactive 6-Step Flowchart */}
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
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  <GitMerge className="h-4 w-4 text-emerald-600" />
                  Ý tưởng Hợp lý Của Tác giả
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {SYNERGIES.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-3 py-1.5"
                  >
                    <span className="shrink-0 font-mono text-[10.5px] font-extrabold text-emerald-700">{s.label}</span>
                    <span className="text-right text-[11.5px] text-slate-700">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="crimson" className="col-span-7 p-3.5" delay={0.14}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-rose-800">
                  <Cpu className="h-4 w-4 text-rose-600" />
                  4 Lý do Không Thể Dựng Lại Code Từ Bài Báo
                </span>
                <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-rose-800">
                  Thiếu đặc tả kỹ thuật
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {FLAWS.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.tag}
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-white p-2"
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
