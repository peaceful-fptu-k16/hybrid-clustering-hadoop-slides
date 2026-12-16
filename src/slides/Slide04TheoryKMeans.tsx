import React from 'react';
import { Player } from '@remotion/player';
import { AlertOctagon, CheckCircle2, Compass, Sigma, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { KMeansConvergence25D } from '../remotion/compositions/KMeansConvergence25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

export const Slide04TheoryKMeans: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 7 Cols: Remotion Lloyd Simulation + Equation Pill */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3">
          <div className="telemetry-stage-frame flex-1 overflow-hidden p-1.5">
            <Player
              component={KMeansConvergence25D}
              durationInFrames={240}
              compositionWidth={640}
              compositionHeight={410}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>

          <div className="glass-cyan flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[12px] font-bold text-cyan-200">
              <Sigma className="h-4 w-4 text-cyan-300" />
              <span>Hàm mục tiêu WCSS: min Σᵢ Σₓ∈Cᵢ ‖x − μᵢ‖²</span>
            </div>
            <span className="rounded-lg bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-200">
              Cụm lồi Voronoi
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Tradeoff Chips + 2 Theory Audits */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          {/* Strength & Weakness Side-by-Side */}
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.06}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-emerald-300">
                  Ưu điểm
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="mt-1 font-mono text-[20px] font-extrabold text-white">O(nkt)</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-300">
                Nhanh, tuyến tính theo n, cài đặt đơn giản với k nhỏ.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-amber-300">
                  Hạn chế thật
                </span>
                <Compass className="h-4 w-4 text-amber-300" />
              </div>
              <div className="mt-1 font-mono text-[17px] font-extrabold text-white">Chọn trước k</div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-300">
                Nhạy với tâm khởi tạo ngẫu nhiên &amp; dễ kẹt cực tiểu cục bộ.
              </p>
            </SpotlightCard>
          </div>

          {/* Audit 1: Typo Definition */}
          <SpotlightCard accent="crimson" className="flex-1 p-4" delay={0.16}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center gap-2">
                <AlertOctagon className="h-4 w-4 text-rose-300" />
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-300">
                  Lỗi Định nghĩa · Mục 2 (tr. 241)
                </span>
              </div>
              <div className="mt-2 rounded-xl border border-rose-400/25 bg-black/35 px-3 py-2 font-mono text-[11.5px] text-rose-200">
                “...same cluster groups are <span className="font-extrabold underline">very different</span>...”
              </div>
              <p className="mt-2 text-pretty-vi text-[12px] leading-snug text-slate-300">
                Lỗi gõ ngược nghĩa bản chất: điểm trong cùng cụm phải <strong>rất giống nhau (very similar)</strong> chứ không phải khác nhau.
              </p>
            </div>
          </SpotlightCard>

          {/* Audit 2: Misconception */}
          <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.22}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center gap-2">
                <TriangleAlert className="h-4 w-4 text-orange-300" />
                <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-orange-300">
                  Ngộ nhận Lý thuyết về k-means
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-[14.5px] font-extrabold text-white">
                Lloyd k-means không bỏ sót điểm ngoài cụm
              </h3>
              <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-300">
                Mọi điểm dữ liệu đều bị ép gán vào tâm gần nhất. Hiện tượng sót 7 tháng ở thực nghiệm do tác giả lọc/cài đặt riêng, không phải lỗi thuật toán chuẩn.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
