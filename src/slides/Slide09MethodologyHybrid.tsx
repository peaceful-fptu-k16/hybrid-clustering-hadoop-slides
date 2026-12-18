import React from 'react';
import { AlertOctagon, Cpu, GitFork, Layers, ServerCrash, SlidersHorizontal } from 'lucide-react';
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
  { id: 'b1', label: 'B1 Đọc tệp', frame: 10, summary: 'Đọc 1.095 dòng qua Java BufferedReader', accentColor: '#0284C7' },
  { id: 'b2', label: 'B2 k-means', frame: 55, summary: 'Gom đợt đầu được 5 tháng (444 dòng)', accentColor: '#0284C7' },
  { id: 'b3', label: 'B3 Kiểm tra', frame: 100, summary: 'Chưa đủ 12 tháng → Kích hoạt nhánh bổ sung', accentColor: '#7C3AED' },
  { id: 'b4', label: 'B4 Hierarchical', frame: 145, summary: 'Gom tiếp được 8 tháng (bỏ qua lượt k-means)', accentColor: '#059669' },
  { id: 'b5', label: 'B5 Lọc HashMap', frame: 190, summary: 'Xóa bản sao Tháng 02 bị trùng (−84 dòng)', accentColor: '#EA580C' },
  { id: 'b6', label: 'B6 Hoàn tất', frame: 235, summary: 'Đủ 12/12 tháng · F₁ = 0.90 sau 11 giây', accentColor: '#059669' },
];

export const Slide09MethodologyHybrid: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Full-Bleed 1180x284 6-Step Flowchart — fills 98%+ of 1212px width */}
        <InteractiveSimulationStage
          component={HybridPipeline25D}
          durationInFrames={270}
          compositionWidth={1180}
          compositionHeight={284}
          isPlaying={isPlaying}
          steps={HYBRID_STEPS}
          playerHeightClass="h-[284px]"
        />

        {/* Bottom 2-Column Deep Architectural & Algorithmic Critique (Flaw #1 & #2) */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Left 6 Cols: Flaw #1 — Hadoop MapReduce Architecture Errors */}
          <SpotlightCard accent="crimson" className="col-span-6 p-4" delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2 border-b border-rose-100 pb-1.5">
                <span className="inline-flex items-center gap-2 font-display text-[15px] font-extrabold text-rose-900">
                  <ServerCrash className="h-4 w-4 text-rose-600" />
                  <span>1. Lỗi Nghiêm trọng về Kiến trúc Hadoop MapReduce</span>
                </span>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-2.5 text-[12.8px] leading-snug">
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-white px-3.5 py-2.5">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <div>
                    <strong className="text-slate-900">Lạm dụng Java BufferedReader thay vì InputFormat chuẩn:</strong>{' '}
                    <span className="text-slate-700">
                      Đọc tệp trực tiếp rồi mới đẩy vào Map làm <strong>phá vỡ phân mảnh song song (InputSplit)</strong> của HDFS, dễ gây tràn RAM (<code>OutOfMemoryError</code>) trên từng node khi xử lý Big Data.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-white px-3.5 py-2.5">
                  <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <div>
                    <strong className="text-slate-900">Không định nghĩa cặp &lt;Key, Value&gt; &amp; Shuffle/Sort:</strong>{' '}
                    <span className="text-slate-700">
                      Mô tả Map và Reduce chung chung như quy trình lập trình tuần tự — thiếu hoàn toàn đặc tả đầu ra Mapper, luồng Shuffle/Sort và cơ chế Reducer hợp nhất cụm phân tán.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Right 6 Cols: Flaw #2 — Algorithm Essence & Complexity Errors */}
          <SpotlightCard accent="ember" className="col-span-6 p-4" delay={0.14}>
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2 border-b border-orange-100 pb-1.5">
                <span className="inline-flex items-center gap-2 font-display text-[15px] font-extrabold text-orange-900">
                  <GitFork className="h-4 w-4 text-orange-600" />
                  <span>2. Sai lầm về Bản chất Thuật toán &amp; Độ phức tạp</span>
                </span>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-2.5 text-[12.8px] leading-snug">
                <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-white px-3.5 py-2.5">
                  <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                  <div>
                    <strong className="text-slate-900">Lỗ hổng Hybrid Logic tại Bước 3:</strong>{' '}
                    <span className="text-slate-700">
                      Về toán học k-means <strong>luôn gán 100% điểm dữ liệu</strong> vào tâm gần nhất (trừ khi đặt ngưỡng ngoại lai <em>outlier threshold</em>, nhưng bài báo không định nghĩa bất kỳ tham số nào).
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-white px-3.5 py-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                  <div>
                    <strong className="text-slate-900">Hierarchical bước sau làm mất ý nghĩa Big Data:</strong>{' '}
                    <span className="text-slate-700">
                      Thời gian <code>O(N³)</code> (tối ưu <code>O(N² log N)</code>) và RAM <code>O(N²)</code> không khả thi với dữ liệu lớn; bài báo cũng <strong>không song song hóa ma trận khoảng cách</strong> trên MapReduce.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
