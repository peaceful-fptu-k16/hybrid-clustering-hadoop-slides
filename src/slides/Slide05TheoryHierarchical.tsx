import React from 'react';
import { ArrowDownUp, ArrowUpDown, Dna, HardDrive, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage } from '../components/InteractiveSimulationStage';
import { DendrogramTree25D } from '../remotion/compositions/DendrogramTree25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

export const Slide05TheoryHierarchical: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 5 Cols: Rich Complexity Critique O(N³)/O(N² log N) & Bio Copy-Paste Audit */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-700">Bottom-up</span>
                <ArrowUpDown className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">Agglomerative (Gộp dần)</div>
              <p className="mt-1 text-pretty-vi text-[11.5px] leading-relaxed text-slate-600">
                Mỗi điểm là 1 cụm riêng, gộp dần cặp gần nhất lên thành cây; <strong>không cần đoán trước k</strong>.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="cyan" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-extrabold uppercase text-sky-700">Top-down</span>
                <ArrowDownUp className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-slate-900">Divisive (Tách dần)</div>
              <p className="mt-1 text-pretty-vi text-[11.5px] leading-relaxed text-slate-600">
                Bắt đầu từ 1 cụm lớn duy nhất chứa mọi điểm, tách nhỏ dần từng tầng cho tới mức cắt mong muốn.
              </p>
            </SpotlightCard>
          </div>

          {/* Deep Complexity Critique (User's Flaw #2) */}
          <SpotlightCard accent="crimson" className="flex-1 p-3.5" delay={0.15}>
            <div className="flex h-full flex-col justify-between gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-extrabold uppercase text-rose-700">
                  <HardDrive className="h-4 w-4 shrink-0" />
                  <span>Phản biện: Mất ý nghĩa Big Data</span>
                </span>
                <span className="shrink-0 rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-rose-800">
                  O(N³) · RAM O(N²)
                </span>
              </div>

              <div className="rounded-xl border border-rose-200 bg-white px-3 py-2 font-mono text-[11.5px] font-bold text-slate-800">
                N = 1 triệu điểm → Ma trận 10¹² ô ≈ <span className="text-rose-600">4.000 GB RAM!</span>
              </div>

              <ul className="space-y-1 text-pretty-vi text-[11.5px] leading-relaxed text-slate-700">
                <li>
                  • <strong>Chi phí cực lớn:</strong> Thời gian chạy <code>O(N³)</code> (tối ưu nhất <code>O(N² log N)</code>) và không gian <code>O(N²)</code> để lưu ma trận khoảng cách.
                </li>
                <li>
                  • <strong>Thiếu cơ chế phân tán:</strong> Đưa Hierarchical vào bước sau hoàn toàn bất khả thi trên Big Data thật; bài báo cũng <strong>không hề trình bày cách song song hóa ma trận khoảng cách trên MapReduce</strong>.
                </li>
              </ul>
            </div>
          </SpotlightCard>

          {/* Bio Copy-Paste Trace */}
          <SpotlightCard accent="amber" className="p-3.5" delay={0.2}>
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase text-amber-800">
              <Dna className="h-4 w-4 shrink-0 text-amber-600" />
              <span>Dấu vết Sao chép Tài liệu Tin sinh học (tr. 241–242)</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[11.5px]">
              <div className="rounded-xl border border-amber-200 bg-white px-2.5 py-1.5">
                <div className="flex items-center gap-1 font-mono text-[10px] font-extrabold text-amber-700">
                  <TriangleAlert className="h-3 w-3" /> Hình 2 bản gốc
                </div>
                <div className="mt-0.5 font-bold text-slate-900">Sai chính tả “DENDOGRAM”</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-white px-2.5 py-1.5">
                <div className="font-mono text-[10px] font-extrabold text-amber-700">Mục 2.2 · Thuật ngữ lạc đề</div>
                <div className="mt-0.5 font-bold text-slate-900">“expression patterns” (gen)</div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: Continuous Seamless Looping Dendrogram (No Step Bar / Replay) */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3">
          <InteractiveSimulationStage
            component={DendrogramTree25D}
            durationInFrames={260}
            compositionWidth={640}
            compositionHeight={410}
            isPlaying={isPlaying}
            loop
            hideControls
            playerHeightClass="h-[422px]"
          />

          <div className="surface-emerald flex items-center justify-between gap-4 px-4 py-2.5 text-[12px]">
            <span className="font-semibold text-emerald-950">
              <strong>Nguyên lý Dendrogram:</strong> Vòng tròn dưới sàn là các nhóm điểm gộp dần; lát cắt ngang <code>h*</code> quyết định số cụm đầu ra.
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-md bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-800">
              Không cần đoán k
            </span>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
