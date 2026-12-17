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
  { id: 'b1', label: 'B1 6 điểm rời', frame: 25, summary: 'Mỗi điểm là 1 nhóm riêng trên mặt sàn', accentColor: '#475569' },
  { id: 'b2', label: 'B2 Gộp gần nhất', frame: 90, summary: 'Nối các cặp sát nhau (A+B), (E+F), D+(E,F)', accentColor: '#059669' },
  { id: 'b3', label: 'B3 Dựng cây lớn', frame: 150, summary: 'Hợp nhất dần lên đỉnh cây phân cấp', accentColor: '#0284C7' },
  { id: 'b4', label: 'B4 Đặt lát cắt h*', frame: 215, summary: 'Cắt ngang cây thu 2 cụm mà không cần đoán k', accentColor: '#EA580C' },
];

export const Slide05TheoryHierarchical: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 5 Cols: 2 Directions + Concrete 4TB RAM Proof + Bio Trace */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-700">Từ dưới lên</span>
                <ArrowUpDown className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">
                Gộp dần (Agglom.)
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Từ các điểm lẻ gộp thành cây lớn; <strong>không cần đoán trước k</strong>.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="cyan" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-sky-700">Từ trên xuống</span>
                <ArrowDownUp className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">
                Tách dần (Divisive)
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Gom tất cả vào 1 khối lớn rồi chẻ nhỏ dần theo từng tầng.
              </p>
            </SpotlightCard>
          </div>

          {/* Concrete Big Data Memory Math */}
          <SpotlightCard accent="crimson" className="p-3.5" delay={0.15}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-rose-700">
                <HardDrive className="h-4 w-4" />
                <span>Vì sao thất bại trên Big Data thật?</span>
              </div>
              <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-rose-800">
                Bộ nhớ O(n²)
              </span>
            </div>
            <div className="mt-2 rounded-xl border border-rose-200 bg-white px-3 py-2 font-mono text-[11.5px] font-bold text-slate-800">
              1 triệu điểm → Ma trận 10¹² ô ≈ <span className="text-rose-600">4.000 GB RAM!</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-snug text-slate-700">
              Máy chủ sẽ <strong>tràn RAM ngay lập tức</strong> trước cả khi kịp chạy chậm hơn k-means.
            </p>
          </SpotlightCard>

          {/* Bio Copy-Paste Trace */}
          <SpotlightCard accent="amber" className="flex-1 p-3.5" delay={0.2}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-amber-800">
                <Dna className="h-4 w-4 text-amber-600" />
                <span>Dấu vết Sao chép Tài liệu Sinh học (tr. 241–242)</span>
              </div>
              <div className="my-1.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-amber-200 bg-white p-2">
                  <div className="flex items-center gap-1 font-mono text-[10px] font-extrabold text-amber-700">
                    <TriangleAlert className="h-3 w-3" /> Hình 2 Gốc
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-bold text-slate-900">
                    Sai chính tả “DENDOGRAM”
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-white p-2">
                  <div className="font-mono text-[10px] font-extrabold text-amber-700">Mục 2.2 · Lạc đề</div>
                  <div className="mt-0.5 text-[11.5px] font-bold text-slate-900">
                    “expression patterns”
                  </div>
                </div>
              </div>
              <p className="text-[11.5px] leading-snug text-slate-700">
                Giữ nguyên thuật ngữ <em>biểu hiện gen</em> của tin sinh học dù bài báo đang xét dữ liệu thời tiết.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: 2.5D Dual-Plane Dendrogram Stage */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <InteractiveSimulationStage
            component={DendrogramTree25D}
            durationInFrames={240}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            steps={HIER_STEPS}
            playerHeightClass="h-[382px]"
          />

          <div className="surface-emerald flex items-center justify-between px-4 py-2 text-[12px]">
            <span className="font-bold text-emerald-950">
              Trực quan: Vòng tròn dưới sàn là các nhóm điểm gộp lại; khung phía trên là lịch sử gộp cây.
            </span>
            <span className="whitespace-nowrap rounded-lg bg-emerald-100 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-emerald-800">
              Không cần đoán k
            </span>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
