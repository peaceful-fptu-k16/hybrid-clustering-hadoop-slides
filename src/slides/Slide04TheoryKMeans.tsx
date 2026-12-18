import React from 'react';
import { AlertOctagon, CheckCircle2, Compass, Sigma, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage } from '../components/InteractiveSimulationStage';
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
        {/* Left 6.5 -> 7 Cols: Continuous Seamless Looping k-means Diagram (No Step Bar / Replay) */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3">
          <InteractiveSimulationStage
            component={KMeansConvergence25D}
            durationInFrames={260}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            loop
            hideControls
            playerHeightClass="h-[422px]"
          />

          <div className="surface-cyan flex items-center justify-between gap-4 px-4 py-2.5 text-[12px]">
            <div className="flex items-center gap-2 font-semibold text-sky-950">
              <Sigma className="h-4 w-4 shrink-0 text-sky-600" />
              <span>
                <strong>Hàm mục tiêu WCSS:</strong> Tối thiểu hóa tổng bình phương khoảng cách Euclidean từ mỗi điểm tới tâm cụm gần nhất.
              </span>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-md bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-sky-800">
              Chi phí O(n·k·t)
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Rich Presenter-Ready Mechanics + Hybrid Logic Critique */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-emerald-700">Ưu điểm chính</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">Tốc độ tuyến tính O(n)</div>
              <p className="mt-1 text-pretty-vi text-[11.5px] leading-relaxed text-slate-600">
                Hội tụ nhanh qua 4 bước Lloyd, dễ song song hóa Mapper–Reducer khi kích thước dữ liệu tăng lớn.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-amber-800">Hạn chế thực sự</span>
                <Compass className="h-4 w-4 text-amber-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">Phụ thuộc số cụm k</div>
              <p className="mt-1 text-pretty-vi text-[11.5px] leading-relaxed text-slate-600">
                Phải chọn trước <code>k</code>; dễ rơi vào cực trị cục bộ khi đặt tâm khởi tạo xấu hoặc có nhiễu ngoại lai.
              </p>
            </SpotlightCard>
          </div>

          {/* Critique 1: Inverted Definition */}
          <SpotlightCard accent="crimson" className="p-3.5" delay={0.15}>
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-rose-700">
              <AlertOctagon className="h-4 w-4 shrink-0" />
              <span>Lỗi 1 · Định nghĩa ngược bản chất (Mục 2, tr. 241)</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2.5 text-[11.5px] leading-snug">
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5">
                <div className="font-extrabold text-rose-700">❌ Bản gốc in sai:</div>
                <p className="mt-0.5 text-slate-700">
                  Các điểm cùng 1 cụm lại <strong>“very different”</strong> (rất khác nhau).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
                <div className="font-extrabold text-emerald-700">✓ Bản chất toán học:</div>
                <p className="mt-0.5 text-slate-700">
                  Điểm cùng cụm phải <strong>rất tương đồng</strong> (high intra-cluster similarity).
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Critique 2: Deep Hybrid Logic Flaw */}
          <SpotlightCard accent="ember" className="flex-1 p-3.5" delay={0.2}>
            <div className="flex h-full flex-col justify-start gap-2">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-orange-700">
                <TriangleAlert className="h-4 w-4 shrink-0" />
                <span>Lỗi 2 · Lỗ hổng Hybrid Logic: “k-means để sót điểm”</span>
              </div>
              <ul className="space-y-1.5 text-pretty-vi text-[12px] leading-relaxed text-slate-700">
                <li>
                  • <strong>Toán học chuẩn:</strong> k-means <strong>luôn gán 100% điểm dữ liệu</strong> vào một tâm cụm gần nhất (phân hoạch kín toàn không gian Voronoi).
                </li>
                <li>
                  • <strong>Thiếu ngưỡng ngoại lai:</strong> Chỉ có thể bỏ sót điểm nếu định nghĩa <em>ngưỡng cắt khoảng cách (outlier threshold)</em> — nhưng bài báo <strong>không hề nêu tham số hay công thức ngưỡng nào</strong>.
                </li>
                <li>
                  • <strong>Hệ quả:</strong> Điều kiện rẽ nhánh <em>“nếu dữ liệu chưa thuộc cụm nào thì chuyển sang Hierarchical”</em> là vô nghĩa về mặt thuật toán.
                </li>
              </ul>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
