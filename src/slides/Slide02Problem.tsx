import React, { useEffect, useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { AlertTriangle, GitMerge, RotateCcw, Scale, ServerCrash } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { BigDataBottleneck25D } from '../remotion/compositions/BigDataBottleneck25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

export const Slide02Problem: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  const playerRef = useRef<PlayerRef>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      if (isPlaying) {
        playerRef.current?.play();
      } else {
        playerRef.current?.pause();
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [isPlaying]);

  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Full-Bleed Diagram: 1180x296 fills 100% of 1212px width at h-[304px] — ZERO sidebars! */}
        <div className="sim-stage-frame relative overflow-hidden p-1.5">
          <div className="h-[304px] w-full overflow-hidden rounded-xl bg-[#F8FAFD]">
            <Player
              ref={playerRef}
              component={BigDataBottleneck25D}
              durationInFrames={200}
              compositionWidth={1180}
              compositionHeight={296}
              fps={30}
              initiallyMuted
              loop={false}
              moveToBeginningWhenEnded={false}
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              playerRef.current?.seekTo(0);
              playerRef.current?.play();
            }}
            title="Phát lại minh họa"
            className="keycap-3d absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-lg border border-slate-300 border-b-slate-400 bg-white px-2.5 py-1 font-mono text-[10.5px] font-extrabold text-slate-800 shadow-sm transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3 text-sky-600" />
            <span>Phát lại</span>
          </button>
        </div>

        {/* Bottom 3 Tight High-Density Presenter Cards (13px crisp text, zero blank voids) */}
        <div className="grid flex-1 grid-cols-12 gap-3.5">
          <SpotlightCard accent="crimson" className="col-span-4 p-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2 border-b border-rose-100 pb-1.5">
                <h3 className="font-display text-[15.5px] font-extrabold text-slate-900">
                  1. Điểm nghẽn RDBMS đơn nút
                </h3>
                <ServerCrash className="h-4 w-4 shrink-0 text-rose-600" />
              </div>
              <ul className="flex flex-1 flex-col justify-around gap-1.5 text-[13px] leading-snug text-slate-700">
                <li>
                  • <strong>Bùng nổ GB → ZB:</strong> Dữ liệu phi cấu trúc vượt xa giới hạn mở rộng dọc của 1 máy chủ đơn lẻ.
                </li>
                <li>
                  • <strong>6 thách thức Big Data:</strong> Quy mô, tốc độ sinh, tính đa dạng, nhiễu đo, lưu trữ và truy vấn kịp thời.
                </li>
                <li>
                  • <strong>Chuyển sang Hadoop:</strong> Lưu phân mảnh trên HDFS và đẩy tính toán song song bằng MapReduce.
                </li>
              </ul>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="cyan" className="col-span-4 p-4" delay={0.1}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2 border-b border-sky-100 pb-1.5">
                <h3 className="font-display text-[15.5px] font-extrabold text-slate-900">
                  2. Thế kẹt k-means ↔ Hierarchical
                </h3>
                <Scale className="h-4 w-4 shrink-0 text-sky-600" />
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2.5 text-[12.5px] leading-snug">
                <div className="flex flex-col justify-between rounded-xl border border-sky-200 bg-white p-2.5">
                  <div className="font-mono text-[11.5px] font-extrabold text-sky-700">k-means (Tĩnh)</div>
                  <p className="text-slate-700">
                    Nhanh <code>O(n·k·t)</code> (5s), nhưng phải <strong>đoán trước k</strong> và lệ thuộc tâm đầu.
                  </p>
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-white p-2.5">
                  <div className="font-mono text-[11.5px] font-extrabold text-emerald-700">Hierarchical (Động)</div>
                  <p className="text-slate-700">
                    Gom theo cây không cần đoán k, nhưng <strong>chậm O(N³)</strong> và tốn RAM <code>O(N²)</code>.
                  </p>
                </div>
              </div>
              <div className="text-[12px] font-bold text-sky-900">
                → Chạy đơn lẻ đều đánh đổi giữa tốc độ và độ phủ cụm.
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard accent="ember" className="col-span-4 p-4" delay={0.15}>
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2 border-b border-orange-100 pb-1.5">
                <h3 className="font-display text-[15.5px] font-extrabold text-slate-900">
                  3. Động lực Lai hóa &amp; Điểm mù
                </h3>
                <GitMerge className="h-4 w-4 shrink-0 text-orange-600" />
              </div>
              <ul className="space-y-1.5 text-[13px] leading-snug text-slate-700">
                <li>
                  • <strong>Chiến lược đề xuất:</strong> Chạy k-means gom nhanh đợt đầu, rồi gọi Hierarchical phủ phần còn lại.
                </li>
                <li>
                  • <strong>Kỳ vọng công bố:</strong> Phủ trọn 12/12 cụm tháng trên tập NCDC 1907 và đạt điểm <strong>F₁ = 0.90</strong>.
                </li>
              </ul>
              <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] font-bold text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Abstract không nêu rõ bản lai chạy chậm nhất{' '}
                  <span className="whitespace-nowrap">(11s &gt; 9s &gt; 5s)</span> so với hai phương pháp gốc.
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
