import React from 'react';
import { AlertOctagon, CheckCircle2, Compass, Sigma, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { KMeansConvergence25D } from '../remotion/compositions/KMeansConvergence25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const KMEANS_STEPS: SimStep[] = [
  { id: 'b1', label: 'B1 Đặt thử 2 tâm', frame: 20, summary: 'Thả ngẫu nhiên 2 ghim tâm C₁, C₂', accentColor: '#475569' },
  { id: 'b2', label: 'B2 Chia nhóm', frame: 85, summary: 'Điểm gần tâm nào thì thuộc về nhóm đó', accentColor: '#0284C7' },
  { id: 'b3', label: 'B3 Dời tâm', frame: 145, summary: 'Kéo tâm về đúng chính giữa (trung bình) nhóm', accentColor: '#EA580C' },
  { id: 'b4', label: 'B4 Hội tụ (Hình 1)', frame: 215, summary: 'Tâm đứng yên tại (0,0) & (1,1)', accentColor: '#059669' },
];

export const Slide04TheoryKMeans: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: 2.5D Interactive 4-Step Lloyd Walkthrough */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <InteractiveSimulationStage
            component={KMeansConvergence25D}
            durationInFrames={240}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            steps={KMEANS_STEPS}
            playerHeightClass="h-[382px]"
          />

          <div className="surface-cyan flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-2 text-[12px] font-bold text-sky-950">
              <Sigma className="h-4 w-4 shrink-0 text-sky-600" />
              <span>
                Nguyên lý: Tối thiểu tổng bình phương khoảng cách từ điểm tới tâm cụm (<code>WCSS</code>)
              </span>
            </div>
            <span className="whitespace-nowrap rounded-lg bg-sky-100 px-2.5 py-0.5 font-mono text-[10.5px] font-extrabold text-sky-800">
              Tốc độ tuyến tính O(n)
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Pros/Cons + Clear "Sai vs Đúng" Theory Audits */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-emerald-700">Điểm mạnh</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[16px] font-extrabold text-slate-900">Chạy rất nhanh</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Chi phí <code>O(n·k·t)</code> tăng bậc nhất theo số dòng dữ liệu <code>n</code>.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-amber-800">Điểm yếu thật</span>
                <Compass className="h-4 w-4 text-amber-600" />
              </div>
              <div className="mt-1 font-display text-[16px] font-extrabold text-slate-900">Phải đoán trước k</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Đặt tâm ban đầu xấu hoặc có điểm nhiễu (outlier) sẽ làm lệch cụm.
              </p>
            </SpotlightCard>
          </div>

          {/* Critique 1: Sai vs Đúng */}
          <SpotlightCard accent="crimson" className="flex-1 p-3.5" delay={0.16}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-rose-700">
                <AlertOctagon className="h-4 w-4" />
                <span>Phát hiện Lỗi 1 · Định nghĩa ngược nghĩa (Mục 2, tr. 241)</span>
              </div>
              <div className="my-1.5 grid grid-cols-2 gap-2 text-[11.5px]">
                <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-2">
                  <div className="font-extrabold text-rose-700">❌ Bài báo in sai:</div>
                  <div className="mt-0.5 text-slate-700">
                    Điểm cùng cụm <strong>“very different”</strong> (rất khác nhau).
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-2">
                  <div className="font-extrabold text-emerald-700">✓ Bản chất đúng:</div>
                  <div className="mt-0.5 text-slate-700">
                    Điểm cùng cụm phải <strong>rất giống nhau</strong> (similar).
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Critique 2: No Unclustered Points */}
          <SpotlightCard accent="ember" className="flex-1 p-3.5" delay={0.22}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-orange-700">
                <TriangleAlert className="h-4 w-4" />
                <span>Phát hiện Lỗi 2 · Hiểu nhầm rằng k-means “bỏ sót điểm”</span>
              </div>
              <p className="mt-1.5 text-pretty-vi text-[12px] leading-snug text-slate-700">
                Tác giả nói k-means để sót nhiều điểm ngoài cụm nên phải gọi Hierarchical gom tiếp. Thực tế toán học: <strong>mọi điểm luôn được chia về 1 tâm gần nhất</strong> — việc sót 7 tháng là do code lọc riêng của tác giả.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
