import React from 'react';
import { AlertOctagon, ArrowRightLeft, Cpu, FileCode2, Laptop, Shuffle } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { MapReduceFlow25D } from '../remotion/compositions/MapReduceFlow25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
  activeTab?: 'dataflow' | 'audit';
  onChangeTab?: (tab: 'dataflow' | 'audit') => void;
}

const MR_STEPS: SimStep[] = [
  { id: 'hdfs', label: '1. HDFS Split', frame: 10, summary: 'Đọc bản ghi nhiệt độ thô (-0139, -0117)', accentColor: '#0284C7' },
  { id: 'map', label: '2. Mapper', frame: 60, summary: 'Chia nguyên /10 → (01-01-1907, -13)', accentColor: '#4F46E5' },
  { id: 'shuf', label: '3. Shuffle & Sort', frame: 115, summary: 'Gom tối đa 3 lần đo cùng khóa ngày', accentColor: '#EA580C' },
  { id: 'red', label: '4. Reducer', frame: 170, summary: 'Phân cụm & tìm MAX(-13, -11, -16)', accentColor: '#059669' },
  { id: 'out', label: '5. Output', frame: 230, summary: 'Xuất part-0001 (Max = -11°C)', accentColor: '#D97706' },
];

export const Slide08SystemMapReduce: React.FC<Props> = ({
  slide,
  totalSlides,
  isPlaying,
  activeTab = 'dataflow',
  onChangeTab,
}) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top Command Switcher */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white/95 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => onChangeTab?.('dataflow')}
              className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'dataflow'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Tab 1: Kiến trúc MapReduce (Mapper → Reducer)
            </button>
            <button
              type="button"
              onClick={() => onChangeTab?.('audit')}
              className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'audit'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Tab 2: Kiểm toán đối chứng Fig. 3 ↔ Fig. 4
            </button>
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-bold text-slate-600 shadow-sm">
            Section 4 • Trang 244 (Hadoop MapReduce)
          </span>
        </div>

        {activeTab === 'dataflow' ? (
          <>
            <InteractiveSimulationStage
              component={MapReduceFlow25D}
              durationInFrames={270}
              compositionWidth={1180}
              compositionHeight={350}
              isPlaying={isPlaying}
              steps={MR_STEPS}
              playerHeightClass="h-[268px]"
            />

            <div className="grid flex-1 grid-cols-3 gap-4">
              <SpotlightCard accent="cyan" className="p-3.5" delay={0.05}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-sky-700">Pha Mapper</span>
                  <FileCode2 className="h-4 w-4 text-sky-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Trích cặp <code className="font-semibold text-sky-800">(Text Date, IntWritable Temp/10)</code> và lọc quality code hợp lệ.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="p-3.5" delay={0.1}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-orange-700">
                    Pha Shuffle &amp; Sort
                  </span>
                  <Shuffle className="h-4 w-4 text-orange-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Gom nhóm giá trị nhiệt độ theo khóa ngày (tối đa 3 lần đo/ngày: 06:00, 13:00, 20:00).
                </p>
              </SpotlightCard>

              <SpotlightCard accent="emerald" className="p-3.5" delay={0.15}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-emerald-700">Pha Reducer</span>
                  <Cpu className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Gom cụm theo từng thuật toán và tìm <strong>Max Temperature</strong> trên các cụm thu được.
                </p>
              </SpotlightCard>
            </div>
          </>
        ) : (
          <div className="grid flex-1 grid-cols-12 gap-4">
            {/* Left: Terminal Diff + Single-Node Evidence */}
            <SpotlightCard accent="slate" className="col-span-6 flex flex-col justify-between p-4" delay={0.05}>
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11.5px] font-extrabold uppercase text-sky-700">
                  <ArrowRightLeft className="h-4 w-4" />
                  <span>Đối chiếu Fig. 3 (Input) ↔ Fig. 4 (part-0001)</span>
                </div>
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-900 p-3.5 font-mono text-[11.5px] text-slate-100">
                  <div className="text-slate-400">// Fig. 3 (Raw 1907) → Java int / 10 → Fig. 4</div>
                  <div>
                    13:00 <span className="text-amber-300">-0117</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-11</span> →{' '}
                    <span className="text-sky-300">01-01-1907 &nbsp; -11</span>
                  </div>
                  <div>
                    06:00 <span className="text-amber-300">-0139</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-13</span> →{' '}
                    <span className="text-sky-300">01-01-1907 &nbsp; -13</span>
                  </div>
                  <div>
                    20:00 <span className="text-amber-300">-0161</span> ÷ 10 ={' '}
                    <span className="font-bold text-emerald-400">-16</span> →{' '}
                    <span className="text-sky-300">01-01-1907 &nbsp; -16</span>
                  </div>
                  <div className="border-t border-slate-700 pt-2 text-rose-300">
                    Lặp cặp giống hệt trong Fig. 4: 01-07-1907 &nbsp; -5 &nbsp; (xuất hiện 2 lần!)
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[12px] text-slate-700">
                <Laptop className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                <div>
                  <strong className="text-slate-900">Bằng chứng thực thi đơn nút:</strong> Ảnh chụp{' '}
                  <code className="font-semibold text-sky-700">gedit</code> trên Ubuntu (
                  <code>/home/nav/Downloads/.../part-0001</code>, icon pin 48%/62%) cho thấy chạy trên <strong>1 laptop cá nhân</strong>, không có cụm đa nút.
                </div>
              </div>
            </SpotlightCard>

            {/* Right: 2 Contradiction Cards */}
            <div className="col-span-6 flex flex-col justify-between gap-3.5">
              <SpotlightCard accent="crimson" className="flex-1 p-4" delay={0.1}>
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-rose-700">
                  <AlertOctagon className="h-4 w-4" />
                  <span>Mâu thuẫn 1: IntWritable vs Ví dụ số thập phân</span>
                </div>
                <p className="mt-2 text-pretty-vi text-[12.5px] leading-relaxed text-slate-700">
                  Văn bản khai báo kiểu <code className="font-semibold text-rose-700">IntWritable</code> (số nguyên), nhưng ví dụ ngay bên dưới lại viết{' '}
                  <code className="font-semibold text-amber-700">(19070101, 13.9)</code>, <code className="font-semibold text-amber-700">(19070102, 11.7)</code> — vừa sai kiểu thực vừa sai dấu dương (thực tế là nhiệt độ <strong>âm</strong>).
                </p>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="flex-1 p-4" delay={0.16}>
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-orange-700">
                  <Cpu className="h-4 w-4" />
                  <span>Mâu thuẫn 2: Định dạng ngày &amp; Tính duy nhất</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2.5 text-[12px]">
                  <div className="rounded-xl border border-orange-200 bg-white p-2.5 text-slate-700">
                    <div className="font-mono text-[10.5px] font-bold text-orange-700">Định dạng ngày</div>
                    <div className="mt-1">Văn bản ghi <code>YYYYMMDD</code> nhưng Fig. 4 xuất <code>DD-MM-YYYY</code>.</div>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-white p-2.5 text-slate-700">
                    <div className="font-mono text-[10.5px] font-bold text-orange-700">Unique Key-Value?</div>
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
