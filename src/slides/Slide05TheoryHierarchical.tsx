import React from 'react';
import { ArrowDownUp, ArrowUpDown, Dna, HardDrive, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { DendrogramTree25D } from '../remotion/compositions/DendrogramTree25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const HIER_STEPS: SimStep[] = [
  { id: 'b1', label: 'B1 6 cụm lá', frame: 25, summary: 'Khởi tạo 6 điểm độc lập (h = 0)', accentColor: '#475569' },
  { id: 'b2', label: 'B2 Gộp gần nhất', frame: 90, summary: 'Complete-link gộp (A,B), (E,F) & D+(E,F)', accentColor: '#059669' },
  { id: 'b3', label: 'B3 Toàn cây gốc', frame: 150, summary: 'Dựng cây phân cấp hợp nhất ở h = 5.0', accentColor: '#0284C7' },
  { id: 'b4', label: 'B4 Cắt ngưỡng h*', frame: 215, summary: 'Cắt ở h* tạo 2 cụm không cần định k trước', accentColor: '#EA580C' },
];

export const Slide05TheoryHierarchical: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 5 Cols: Strategy Duel + RAM Bottleneck + Bio Trace */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-700">
                  Bottom-Up
                </span>
                <ArrowUpDown className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">
                Agglomerative
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Gộp dần từng điểm bằng complete-link; không cần đặt trước k.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="cyan" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-sky-700">
                  Top-Down
                </span>
                <ArrowDownUp className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">
                Divisive
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Xuất phát từ 1 cụm lớn rồi tách liên tiếp thành cụm nhỏ.
              </p>
            </SpotlightCard>
          </div>

          <SpotlightCard accent="crimson" className="p-4" delay={0.15}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-700">
                <HardDrive className="h-4 w-4" />
                <span>Nghẽn Thực sự Trên Big Data</span>
              </div>
              <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-700">
                RAM O(n²) · Time O(n³)
              </span>
            </div>
            <p className="mt-2 text-pretty-vi text-[12px] leading-snug text-slate-700">
              Lưu ma trận khoảng cách n × n khiến bộ nhớ bùng nổ trước khi kịp chậm. Với 1 triệu dòng, <strong>tràn RAM (~4 TB)</strong> xảy ra ngay lập tức.
            </p>
          </SpotlightCard>

          <SpotlightCard accent="amber" className="flex-1 p-4" delay={0.2}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-amber-800">
                <Dna className="h-4 w-4 text-amber-600" />
                <span>Dấu vết Sao chép Ngữ cảnh (tr. 241–242)</span>
              </div>
              <div className="my-2 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-amber-200 bg-white p-2.5">
                  <div className="flex items-center gap-1 font-mono text-[10.5px] font-extrabold text-amber-700">
                    <TriangleAlert className="h-3 w-3" /> Fig. 2 Typo
                  </div>
                  <div className="mt-1 text-[11.5px] font-bold text-slate-900">
                    “DENDOGRAM” sinh học
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-2.5">
                  <div className="font-mono text-[10.5px] font-extrabold text-amber-700">
                    Mục 2.2 · Tin sinh học
                  </div>
                  <div className="mt-1 text-[11.5px] font-bold text-slate-900">
                    “expression patterns”
                  </div>
                </div>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-700">
                Văn bản giữ nguyên cụm từ phân tích biểu hiện gen không liên quan đến dữ liệu thời tiết NCDC.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: Interactive 4-Step Dendrogram Walkthrough */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <InteractiveSimulationStage
            component={DendrogramTree25D}
            durationInFrames={240}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            steps={HIER_STEPS}
            playerHeightClass="h-[385px]"
          />

          <div className="surface-emerald flex items-center justify-between px-4 py-2 text-[12px]">
            <span className="font-bold text-emerald-900">
              Ưu điểm cốt lõi: Cây phân cấp linh hoạt, không phụ thuộc số cụm k ban đầu.
            </span>
            <span className="font-mono text-[11px] font-bold text-emerald-700">Complete-link</span>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
