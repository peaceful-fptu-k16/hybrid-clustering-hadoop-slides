import React from 'react';
import { Player } from '@remotion/player';
import { AlertOctagon, ArrowRightLeft, Cpu, FileCode2, Laptop, Shuffle } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { MapReduceFlow25D } from '../remotion/compositions/MapReduceFlow25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
  activeTab?: 'dataflow' | 'audit';
  onChangeTab?: (tab: 'dataflow' | 'audit') => void;
}

export const Slide08SystemMapReduce: React.FC<Props> = ({
  slide,
  totalSlides,
  isPlaying,
  activeTab = 'dataflow',
  onChangeTab,
}) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Top Command Switcher */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-white/15 bg-[#080F20]/90 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => onChangeTab?.('dataflow')}
              className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'dataflow'
                  ? 'bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/45'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              Tab 1: Kiến trúc MapReduce (Mapper → Reducer)
            </button>
            <button
              type="button"
              onClick={() => onChangeTab?.('audit')}
              className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'audit'
                  ? 'bg-orange-500/25 text-orange-200 ring-1 ring-orange-400/45'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              Tab 2: Kiểm toán đối chứng Fig. 3 ↔ Fig. 4
            </button>
          </div>
          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-bold text-slate-300">
            Section 4 • Trang 244 (Hadoop MapReduce)
          </span>
        </div>

        {activeTab === 'dataflow' ? (
          <>
            <div className="telemetry-stage-frame overflow-hidden p-1.5">
              <div className="h-[328px] w-full">
                <Player
                  component={MapReduceFlow25D}
                  durationInFrames={270}
                  compositionWidth={1180}
                  compositionHeight={350}
                  fps={30}
                  loop
                  autoPlay={isPlaying}
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>

            <div className="grid flex-1 grid-cols-3 gap-4">
              <SpotlightCard accent="cyan" className="p-3.5" delay={0.05}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-cyan-300">Pha Mapper</span>
                  <FileCode2 className="h-4 w-4 text-cyan-300" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-300">
                  Trích cặp <code className="text-cyan-200">(Text Date, IntWritable Temp/10)</code> và lọc quality code hợp lệ.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="p-3.5" delay={0.1}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-orange-300">
                    Pha Shuffle &amp; Sort
                  </span>
                  <Shuffle className="h-4 w-4 text-orange-300" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-300">
                  Gom nhóm giá trị nhiệt độ theo khóa ngày (tối đa 3 lần đo/ngày: 06:00, 13:00, 20:00).
                </p>
              </SpotlightCard>

              <SpotlightCard accent="emerald" className="p-3.5" delay={0.15}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-emerald-300">Pha Reducer</span>
                  <Cpu className="h-4 w-4 text-emerald-300" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-300">
                  Gom cụm theo từng thuật toán và tìm <strong>Max Temperature</strong> trên các cụm thu được.
                </p>
              </SpotlightCard>
            </div>
          </>
        ) : (
          <div className="grid flex-1 grid-cols-12 gap-4">
            {/* Left: Terminal Diff + Laptop Evidence */}
            <SpotlightCard accent="slate" className="col-span-6 flex flex-col justify-between p-4" delay={0.05}>
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11.5px] font-extrabold uppercase text-cyan-300">
                  <ArrowRightLeft className="h-4 w-4" />
                  <span>Đối chiếu Fig. 3 (Input) ↔ Fig. 4 (part-0001)</span>
                </div>
                <div className="space-y-2 rounded-xl border border-white/10 bg-[#050914] p-3.5 font-mono text-[11.5px] text-slate-200">
                  <div className="text-slate-500">// Fig. 3 (Raw 1907) → Java int / 10 → Fig. 4</div>
                  <div>
                    13:00 <span className="text-amber-300">-0117</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-11</span> →{' '}
                    <span className="text-cyan-300">01-01-1907 &nbsp; -11</span>
                  </div>
                  <div>
                    06:00 <span className="text-amber-300">-0139</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-13</span> →{' '}
                    <span className="text-cyan-300">01-01-1907 &nbsp; -13</span>
                  </div>
                  <div>
                    20:00 <span className="text-amber-300">-0161</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-16</span> →{' '}
                    <span className="text-cyan-300">01-01-1907 &nbsp; -16</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 text-rose-300">
                    Lặp cặp giống hệt trong Fig. 4: 01-07-1907 &nbsp; -5 &nbsp; (xuất hiện 2 lần!)
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[12px] text-slate-300">
                <Laptop className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <div>
                  <strong className="text-white">Bằng chứng thực thi đơn nút:</strong> Ảnh chụp{' '}
                  <code className="text-cyan-200">gedit</code> trên Ubuntu (
                  <code className="text-slate-300">/home/nav/Downloads/.../part-0001</code>, icon pin 48%/62%) cho thấy chạy trên <strong>1 laptop cá nhân</strong>, không có cụm đa nút.
                </div>
              </div>
            </SpotlightCard>

            {/* Right: 2 Contradiction Cards */}
            <div className="col-span-6 flex flex-col justify-between gap-3.5">
              <SpotlightCard accent="crimson" className="flex-1 p-4" delay={0.1}>
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-rose-300">
                  <AlertOctagon className="h-4 w-4" />
                  <span>Mâu thuẫn 1: IntWritable vs Ví dụ số thập phân</span>
                </div>
                <p className="mt-2 text-pretty-vi text-[12.5px] leading-relaxed text-slate-200">
                  Văn bản khai báo kiểu <code className="text-rose-200">IntWritable</code> (số nguyên), nhưng ví dụ ngay bên dưới lại viết{' '}
                  <code className="text-amber-200">(19070101, 13.9)</code>, <code className="text-amber-200">(19070102, 11.7)</code> — vừa sai kiểu thực vừa sai dấu dương (thực tế là nhiệt độ <strong>âm</strong>).
                </p>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.16}>
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-orange-300">
                  <Cpu className="h-4 w-4" />
                  <span>Mâu thuẫn 2: Định dạng ngày &amp; Tính duy nhất</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2.5 text-[12px]">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-2.5 text-slate-300">
                    <div className="font-mono text-[10.5px] font-bold text-orange-300">Định dạng ngày</div>
                    <div className="mt-1">Văn bản ghi <code>YYYYMMDD</code> nhưng Fig. 4 xuất <code>DD-MM-YYYY</code>.</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-2.5 text-slate-300">
                    <div className="font-mono text-[10.5px] font-bold text-orange-300">Unique Key-Value?</div>
                    <div className="mt-1">Tuyên bố duy nhất nhưng Fig. 4 lặp cặp <code>(01-07-1907, -5)</code>.</div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        )}
      </div>
    </SlideChrome>
  );
};
