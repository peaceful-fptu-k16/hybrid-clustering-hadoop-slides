import React from 'react';
import { Player } from '@remotion/player';
import { ArrowDownUp, ArrowUpDown, Dna, HardDrive, TriangleAlert } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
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
        {/* Reversed Left 5 Cols: Strategy Duel + Memory Bottleneck + Copy-Paste Trace */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          {/* Strategy Duel */}
          <div className="grid grid-cols-2 gap-3">
            <SpotlightCard accent="emerald" className="p-3.5" delay={0.05}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-300">
                  Bottom-Up
                </span>
                <ArrowUpDown className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-white">
                Agglomerative
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-300">
                Gộp dần từng điểm bằng complete-link; không cần đặt trước k.
              </p>
            </SpotlightCard>

            <SpotlightCard accent="cyan" className="p-3.5" delay={0.1}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-extrabold uppercase text-cyan-300">
                  Top-Down
                </span>
                <ArrowDownUp className="h-4 w-4 text-cyan-300" />
              </div>
              <div className="mt-1 font-display text-[14.5px] font-extrabold text-white">
                Divisive
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-300">
                Xuất phát từ 1 cụm lớn rồi tách liên tiếp thành cụm nhỏ.
              </p>
            </SpotlightCard>
          </div>

          {/* Real RAM Bottleneck Card */}
          <SpotlightCard accent="crimson" className="p-4" delay={0.15}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-rose-300">
                <HardDrive className="h-4 w-4" />
                <span>Nghẽn Thực sự Trên Big Data</span>
              </div>
              <span className="rounded-md bg-rose-500/20 px-2 py-0.5 font-mono text-[10.5px] font-bold text-rose-200">
                RAM O(n²) · Time O(n³)
              </span>
            </div>
            <p className="mt-2 text-pretty-vi text-[12px] leading-snug text-slate-300">
              Lưu ma trận khoảng cách n × n khiến bộ nhớ bùng nổ trước khi kịp chậm. Với 1 triệu dòng, <strong>tràn RAM (~4 TB)</strong> xảy ra ngay lập tức.
            </p>
          </SpotlightCard>

          {/* Bio Copy-Paste Trace Evidence */}
          <SpotlightCard accent="amber" className="flex-1 p-4" delay={0.2}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-amber-300">
                <Dna className="h-4 w-4" />
                <span>Dấu vết Sao chép Ngữ cảnh (tr. 241–242)</span>
              </div>
              <div className="my-2 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-amber-400/30 bg-black/35 p-2.5">
                  <div className="flex items-center gap-1 font-mono text-[10.5px] font-extrabold text-amber-300">
                    <TriangleAlert className="h-3 w-3" /> Fig. 2 Typo
                  </div>
                  <div className="mt-1 text-[11.5px] font-semibold text-white">
                    “DENDOGRAM” sinh học
                  </div>
                </div>
                <div className="rounded-xl border border-amber-400/30 bg-black/35 p-2.5">
                  <div className="font-mono text-[10.5px] font-extrabold text-amber-300">
                    Mục 2.2 · Tin sinh học
                  </div>
                  <div className="mt-1 text-[11.5px] font-semibold text-white">
                    “expression patterns”
                  </div>
                </div>
              </div>
              <p className="text-pretty-vi text-[12px] leading-snug text-slate-300">
                Văn bản giữ nguyên cụm từ phân tích biểu hiện gen không liên quan đến dữ liệu thời tiết NCDC.
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: Remotion Dendrogram Telemetry */}
        <div className="col-span-7 flex h-full flex-col justify-between gap-3">
          <div className="telemetry-stage-frame flex-1 overflow-hidden p-1.5">
            <Player
              component={DendrogramTree25D}
              durationInFrames={240}
              compositionWidth={640}
              compositionHeight={410}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <div className="glass-emerald flex items-center justify-between px-4 py-2.5 text-[12px]">
            <span className="font-bold text-emerald-200">
              Ưu điểm cốt lõi: Cây phân cấp linh hoạt, không phụ thuộc số cụm k ban đầu.
            </span>
            <span className="font-mono text-[11px] font-bold text-emerald-300">Complete-link</span>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
