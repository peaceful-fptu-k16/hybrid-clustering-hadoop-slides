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
  { id: 'b1', label: 'B1 Khởi tạo', frame: 20, summary: 'Đặt k = 2 tâm C₁⁰, C₂⁰', accentColor: '#475569' },
  { id: 'b2', label: 'B2 Gán cụm', frame: 85, summary: 'Đo khoảng cách Euclid tới tâm gần nhất', accentColor: '#0284C7' },
  { id: 'b3', label: 'B3 Cập nhật tâm', frame: 145, summary: 'Dịch tâm về trung bình cộng μᵢ', accentColor: '#EA580C' },
  { id: 'b4', label: 'B4 Hội tụ (Fig. 1)', frame: 215, summary: 'Ổn định C₁(0,0) & C₂(1,1) · Voronoi', accentColor: '#059669' },
];

export const Slide04TheoryKMeans: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: Interactive 4-Step Lloyd Walkthrough + Equation Strip */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-2.5">
          <InteractiveSimulationStage
            component={KMeansConvergence25D}
            durationInFrames={240}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            steps={KMEANS_STEPS}
            playerHeightClass="h-[385px]"
          />

          <div className="surface-cyan flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-2 font-mono text-[11.5px] font-bold text-sky-900">
              <Sigma className="h-4 w-4 text-sky-600" />
              <span>Hàm mục tiêu WCSS: min Σᵢ Σₓ∈Cᵢ ‖x − μᵢ‖²</span>
            </div>
            <span className="rounded-lg bg-sky-100 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-sky-800">
              Cụm lồi Voronoi
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Tradeoff Chips + 2 Theory Audits */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.06}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-emerald-700">
                  Ưu điểm
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-mono text-[20px] font-extrabold text-slate-900">O(nkt)</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Nhanh, tuyến tính theo n, cài đặt đơn giản với k nhỏ.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-amber-700">
                  Hạn chế thật
                </span>
                <Compass className="h-4 w-4 text-amber-600" />
              </div>
              <div className="mt-1 font-mono text-[17px] font-extrabold text-slate-900">Chọn trước k</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600">
                Nhạy với tâm khởi tạo ngẫu nhiên &amp; dễ kẹt cực tiểu cục bộ.
              </p>
            </SpotlightCard>
          </div>

          <SpotlightCard accent="crimson" className="flex-1 p-4" delay={0.16}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center gap-2">
                <AlertOctagon className="h-4 w-4 text-rose-600" />
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-700">
                  Lỗi Định nghĩa · Mục 2 (tr. 241)
                </span>
              </div>
              <div className="mt-2 rounded-xl border border-rose-200 bg-white px-3 py-2 font-mono text-[11.5px] text-rose-700">
                “...same cluster groups are <span className="font-extrabold underline">very different</span>...”
              </div>
              <p className="mt-2 text-pretty-vi text-[12px] leading-snug text-slate-700">
                Lỗi gõ ngược nghĩa bản chất: điểm trong cùng cụm phải <strong>rất giống nhau (very similar)</strong> chứ không phải khác nhau.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.22}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center gap-2">
                <TriangleAlert className="h-4 w-4 text-orange-600" />
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-orange-700">
                  Ngộ nhận Lý thuyết về k-means
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-[14.5px] font-extrabold text-slate-900">
                Lloyd k-means không bỏ sót điểm ngoài cụm
              </h3>
              <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-700">
                Mọi điểm dữ liệu đều bị ép gán vào tâm gần nhất. Hiện tượng sót 7 tháng ở thực nghiệm do tác giả lọc/cài đặt riêng, không phải lỗi thuật toán chuẩn.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
