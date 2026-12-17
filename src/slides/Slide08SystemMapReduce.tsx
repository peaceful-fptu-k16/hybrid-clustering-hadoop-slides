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
  { id: 'hdfs', label: '1. Đọc tệp HDFS', frame: 10, summary: 'Đọc 3 dòng đo sáng/chiều/tối ngày 01/01', accentColor: '#0284C7' },
  { id: 'map', label: '2. Bộ cắt Mapper', frame: 60, summary: 'Tách Ngày & chia nguyên Nhiệt độ cho 10', accentColor: '#4F46E5' },
  { id: 'shuf', label: '3. Phễu Shuffle', frame: 115, summary: 'Gom chung 3 nhiệt độ của cùng ngày 01/01', accentColor: '#EA580C' },
  { id: 'red', label: '4. Bộ gộp Reducer', frame: 170, summary: 'Phân cụm & tìm số lớn nhất MAX(-13,-11,-16)', accentColor: '#059669' },
  { id: 'out', label: '5. Tệp Kết quả', frame: 230, summary: 'Xuất part-0001: Ngày 01-01-1907 Max = -11°C', accentColor: '#D97706' },
];

const DIFF_ITEMS = [
  {
    aspect: 'Kiểu số & Dấu nhiệt độ',
    paperSays: 'Khai báo số nguyên (IntWritable) nhưng viết ví dụ thập phân dương: (19070101, 13.9)',
    fig4Shows: 'Trong ảnh Fig. 4 toàn bộ là số nguyên ÂM: -11, -13, -16 (do chia nguyên -0139 ÷ 10)',
  },
  {
    aspect: 'Định dạng Ngày (Key)',
    paperSays: 'Mô tả khóa ngày viết liền dạng YYYYMMDD (ví dụ: 19070101)',
    fig4Shows: 'Ảnh chụp tệp kết quả part-0001 in định dạng DD-MM-YYYY (01-01-1907)',
  },
  {
    aspect: 'Tính duy nhất của cặp',
    paperSays: 'Khẳng định: "Mỗi cặp khóa - giá trị đều là duy nhất (unique)"',
    fig4Shows: 'Mỗi ngày lặp tối đa 3 dòng; riêng cặp (01-07-1907, -5) xuất hiện y hệt nhau 2 lần!',
  },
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
        {/* Top 2.5D Tab Switcher */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => onChangeTab?.('dataflow')}
              className={`rounded-lg px-4 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'dataflow'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Tab 1: Dây chuyền MapReduce 2.5D (5 Pha)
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
              Tab 2: Đối chứng Lời bài viết ↔ Ảnh chụp thật (Fig. 3 &amp; 4)
            </button>
          </div>
          <span className="keycap-3d rounded-lg border border-slate-300 border-b-slate-400 bg-white px-3 py-1 font-mono text-[11px] font-extrabold text-slate-700">
            Mục 4 • Trang 244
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
                  <span className="font-mono text-[11px] font-extrabold uppercase text-sky-800">1. Mapper làm gì?</span>
                  <FileCode2 className="h-4 w-4 text-sky-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Đọc từng dòng văn bản, bỏ qua dòng bị lỗi đo, chỉ cắt lấy <strong>Ngày</strong> và <strong>Nhiệt độ ÷ 10</strong>.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="p-3.5" delay={0.1}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-orange-800">2. Shuffle làm gì?</span>
                  <Shuffle className="h-4 w-4 text-orange-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Tự động gom các lần đo sáng (06h), chiều (13h), tối (20h) có <strong>cùng một ngày</strong> lại với nhau.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="emerald" className="p-3.5" delay={0.15}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-extrabold uppercase text-emerald-800">3. Reducer làm gì?</span>
                  <Cpu className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                  Nhận dữ liệu đã gom để tạo cụm theo từng thuật toán và rút ra <strong>nhiệt độ cao nhất (Max)</strong>.
                </p>
              </SpotlightCard>
            </div>
          </>
        ) : (
          <div className="grid flex-1 grid-cols-12 gap-4">
            {/* Left 8 Cols: Clear Side-by-Side Comparison Table */}
            <SpotlightCard accent="slate" className="col-span-8 flex flex-col justify-between p-4" delay={0.05}>
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11.5px] font-extrabold uppercase text-rose-700">
                  <ArrowRightLeft className="h-4 w-4" />
                  <span>3 Mâu thuẫn Giữa Lời Mô Tả &amp; Ảnh Chụp Tệp Kết Quả (Fig. 4)</span>
                </div>

                <div className="space-y-2.5">
                  {DIFF_ITEMS.map((d) => (
                    <div key={d.aspect} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                      <div className="mb-1 font-display text-[12.5px] font-extrabold text-slate-900">
                        • {d.aspect}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 text-[11.5px]">
                        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-slate-800">
                          <strong className="text-amber-800">Lời trong bài:</strong> {d.paperSays}
                        </div>
                        <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-2.5 py-1.5 text-slate-800">
                          <strong className="text-sky-800">Ảnh thật Fig. 4:</strong> {d.fig4Shows}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Right 4 Cols: Single Laptop Proof + Integer Division Visual */}
            <div className="col-span-4 flex flex-col justify-between gap-3.5">
              <SpotlightCard accent="ember" className="p-4" delay={0.1}>
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-orange-800">
                  <AlertOctagon className="h-4 w-4 text-orange-600" />
                  <span>Vì sao mất phần lẻ .9°C?</span>
                </div>
                <div className="mt-2 rounded-xl border border-orange-200 bg-white p-2.5 text-center font-mono text-[13px] font-extrabold text-slate-900">
                  -0139 ÷ 10 = <span className="text-rose-600">-13</span> <span className="text-xs font-normal text-slate-500">(mất -0.9)</span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-snug text-slate-700">
                  Phép chia số nguyên (<code>int / 10</code>) trong Java tự động cắt cụt phần thập phân, làm giảm độ chính xác nhiệt độ.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="cyan" className="flex-1 p-4" delay={0.15}>
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase text-sky-800">
                    <Laptop className="h-4 w-4 text-sky-600" />
                    <span>Chạy trên 1 Laptop cá nhân</span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-snug text-slate-700">
                    Ảnh chụp trình soạn thảo <code>gedit</code> trên Ubuntu lộ đường dẫn thư mục cá nhân <code>/home/nav/Downloads/...</code> và <strong>biểu tượng pin laptop 48%</strong> — chứng tỏ không chạy trên cụm máy chủ đa nút.
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        )}
      </div>
    </SlideChrome>
  );
};
