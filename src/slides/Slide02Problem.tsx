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
        {/* Top 2.5D/3D Isometric Server Duel */}
        <div className="sim-stage-frame relative overflow-hidden p-1.5">
          <div className="h-[296px] w-full overflow-hidden rounded-xl">
            <Player
              ref={playerRef}
              component={BigDataBottleneck25D}
              durationInFrames={240}
              compositionWidth={1180}
              compositionHeight={335}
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
            title="Phát lại minh họa (1 lần)"
            className="keycap-3d absolute right-4 top-3 inline-flex items-center gap-1 rounded-lg border border-slate-300 border-b-slate-400 bg-white px-2.5 py-1 font-mono text-[10.5px] font-extrabold text-slate-800 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3 text-sky-600" />
            <span>Phát lại</span>
          </button>
        </div>

        {/* Bottom 3 Crystal-Clear 2.5D Story Cards */}
        <div className="grid flex-1 grid-cols-12 gap-4">
          {/* Card 1: Why RDBMS fails */}
          <SpotlightCard accent="crimson" className="col-span-4 p-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-rose-800">
                  1. VẤN ĐỀ HẠ TẦNG
                </span>
                <ServerCrash className="h-4 w-4 text-rose-600" />
              </div>
              <div className="mt-1 font-display text-[15px] font-extrabold text-slate-900">
                1 Máy RDBMS không gánh nổi ZB
              </div>
              <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-700">
                Dữ liệu phình từ <strong>GB → ZB</strong> kèm 6 thách thức (tốc độ, nhiễu, chất lượng...) làm máy chủ cơ sở dữ liệu đơn lẻ nghẽn cứng đầu đọc/ghi.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 2: The Clustering Dilemma (Visual Duel) */}
          <SpotlightCard accent="cyan" className="col-span-4 p-4" delay={0.11}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-sky-100 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-sky-800">
                  2. THẾ KẸT THUẬT TOÁN
                </span>
                <Scale className="h-4 w-4 text-sky-600" />
              </div>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-sky-200 bg-white p-2">
                  <div className="font-mono text-[11px] font-extrabold text-sky-700">k-means</div>
                  <div className="mt-0.5 text-[11px] leading-tight text-slate-700">
                    Chạy nhanh (5s) nhưng <strong>bắt đoán trước k</strong>.
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-2">
                  <div className="font-mono text-[11px] font-extrabold text-emerald-700">Hierarchical</div>
                  <div className="mt-0.5 text-[11px] leading-tight text-slate-700">
                    Tự tìm số cụm nhưng <strong>chậm bậc hai O(n²)</strong>.
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Hybrid Idea + Abstract Blindspot */}
          <SpotlightCard accent="ember" className="col-span-4 p-4" delay={0.17}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10.5px] font-extrabold text-orange-800">
                  3. ĐỘNG LỰC &amp; ĐIỂM MÙ
                </span>
                <GitMerge className="h-4 w-4 text-orange-600" />
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="font-display text-[15px] font-extrabold text-slate-900">
                  Ghép lai trên Hadoop
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-800">
                  <AlertTriangle className="h-3 w-3" /> Chậm 11s
                </span>
              </div>
              <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-700">
                Dùng k-means chạy trước rồi Hierarchical phủ phần thiếu. Tuy nhiên Abstract giấu nhẹm việc bản lai <strong>chạy chậm nhất (11s)</strong>.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SlideChrome>
  );
};
