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
      <div className="grid h-full grid-cols-12 gap-4">
        {/* Left 7 Cols: Exact-Aspect 640:410 Looping k-means Stage (h-[446px] = 100% Width, ZERO sidebars!) */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3">
          <InteractiveSimulationStage
            component={KMeansConvergence25D}
            durationInFrames={260}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            loop
            hideControls
            playerHeightClass="h-[446px]"
          />

          <div className="surface-cyan flex flex-1 flex-col justify-center gap-1.5 px-4 py-3 text-[13px]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-extrabold text-sky-950">
                <Sigma className="h-4 w-4 shrink-0 text-sky-600" />
                <span>Hàm mục tiêu WCSS &amp; Phân hoạch kín không gian Voronoi</span>
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-md bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-sky-800">
                Chi phí O(n·k·t)
              </span>
            </div>
            <p className="text-pretty-vi text-[12.5px] leading-snug text-slate-700">
              Lặp 2 pha: (1) Gán mọi điểm <code>x</code> về tâm gần nhất <code>c* = argmin ||x − μc||²</code>; (2) Cập nhật <code>μc</code> bằng trung bình cộng từng cụm cho tới khi hội tụ.
            </p>
          </div>
        </div>

        {/* Right 5 Cols: Tightly Filled Presenter Cards (12.8px–13px crisp text, zero voids) */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-emerald-700">Ưu điểm chính</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[15px] font-extrabold text-slate-900">Tốc độ tuyến tính</div>
              <p className="mt-1 text-pretty-vi text-[12.5px] leading-snug text-slate-700">
                Chi phí <code>O(n·k·t)</code>, dễ song song hóa trên MapReduce / Spark khi dữ liệu phình lớn.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-amber-800">Hạn chế thực sự</span>
                <Compass className="h-4 w-4 text-amber-600" />
              </div>
              <div className="mt-1 font-display text-[15px] font-extrabold text-slate-900">Phụ thuộc số cụm k</div>
              <p className="mt-1 text-pretty-vi text-[12.5px] leading-snug text-slate-700">
                Phải chọn trước <code>k</code>; dễ kẹt cực trị cục bộ khi đặt tâm đầu xấu hoặc gặp điểm ngoại lai.
              </p>
            </SpotlightCard>
          </div>

          <SpotlightCard accent="crimson" className="p-3.5" delay={0.15}>
            <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-rose-700">
              <AlertOctagon className="h-4 w-4 shrink-0" />
              <span>Lỗi 1 · Định nghĩa ngược bản chất (Mục 2, tr. 241)</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2.5 text-[12.5px] leading-snug">
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5">
                <div className="font-extrabold text-rose-700">❌ Bản gốc in sai:</div>
                <p className="mt-0.5 text-slate-700">
                  Các điểm cùng 1 cụm lại <strong>“very different”</strong> (rất khác nhau).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
                <div className="font-extrabold text-emerald-700">✓ Bản chất đúng:</div>
                <p className="mt-0.5 text-slate-700">
                  Điểm cùng cụm phải <strong>rất tương đồng</strong> (high similarity).
                </p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.2}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center gap-2 border-b border-orange-100 pb-1.5 font-mono text-[11px] font-extrabold uppercase text-orange-800">
                <TriangleAlert className="h-4 w-4 shrink-0 text-orange-600" />
                <span>Lỗi 2 · Lỗ hổng Hybrid Logic: “k-means để sót điểm”</span>
              </div>
              <ul className="flex flex-1 flex-col justify-around gap-2 text-pretty-vi text-[12.8px] leading-snug text-slate-700">
                <li>
                  • <strong>Toán học chuẩn:</strong> k-means <strong>luôn gán 100% điểm dữ liệu</strong> về tâm gần nhất (phân hoạch kín toàn không gian).
                </li>
                <li>
                  • <strong>Thiếu ngưỡng ngoại lai:</strong> Chỉ loại điểm nếu định nghĩa <em>ngưỡng khoảng cách cắt bỏ (outlier threshold)</em> — nhưng bài báo <strong>không nêu bất kỳ tham số hay công thức ngưỡng nào</strong>.
                </li>
                <li>
                  • <strong>Hệ quả:</strong> Điều kiện rẽ nhánh <em>“nếu dữ liệu chưa thuộc cụm nào thì đưa vào Hierarchical”</em> là vô nghĩa về mặt thuật toán.
                </li>
              </ul>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
