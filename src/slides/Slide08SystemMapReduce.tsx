import React from 'react';
import { AlertOctagon, ArrowRightLeft, Cpu, FileCode2, Laptop, ServerCrash, Shuffle } from 'lucide-react';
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
    aspect: '1. Kiểu số & Dấu nhiệt độ',
    paperSays: 'Khai báo số nguyên (IntWritable) nhưng viết ví dụ thập phân dương: (19070101, 13.9).',
    fig4Shows: 'Ảnh thật Fig. 4 toàn bộ là số nguyên ÂM: -11, -13, -16 (do phép chia nguyên -0139 ÷ 10).',
  },
  {
    aspect: '2. Định dạng Ngày (Key) & Tính duy nhất',
    paperSays: 'Mô tả khóa dạng YYYYMMDD và khẳng định “mỗi cặp khóa – giá trị là duy nhất (unique)”.',
    fig4Shows: 'Tệp part-0001 in DD-MM-YYYY (01-01-1907); riêng cặp (01-07-1907, -5) lặp y hệt 2 lần!',
  },
  {
    aspect: '3. Thiếu đặc tả cặp <Key, Value> cho pha Phân cụm',
    paperSays: 'Chỉ nhắc Map và Reduce chung chung như một quy trình lập trình tuần tự.',
    fig4Shows: 'Thiếu hoàn toàn đặc tả đầu ra Mapper, cơ chế Shuffle/Sort và cách Reducer hợp nhất cụm.',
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
        {/* Top Clean Tab Switcher */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => onChangeTab?.('dataflow')}
              className={`rounded-lg px-4 py-1.5 text-[12.5px] font-extrabold transition ${
                activeTab === 'dataflow'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Tab 1: Luồng MapReduce 5 Pha &amp; Lỗ hổng &lt;Key, Value&gt;
            </button>
            <button
              type="button"
              onClick={() => onChangeTab?.('audit')}
              className={`rounded-lg px-4 py-1.5 text-[12.5px] font-extrabold transition ${
                activeTab === 'audit'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Tab 2: Phản biện Kiến trúc Hadoop &amp; Đối chứng Fig. 3–4
            </button>
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-[11.5px] font-bold text-slate-600">
            Mục 4 • Trang 243–244
          </span>
        </div>

        {activeTab === 'dataflow' ? (
          <>
            {/* Full-Bleed 1180x282 Diagram — fills 98%+ of 1212px width at h-[282px] */}
            <InteractiveSimulationStage
              component={MapReduceFlow25D}
              durationInFrames={270}
              compositionWidth={1180}
              compositionHeight={282}
              isPlaying={isPlaying}
              steps={MR_STEPS}
              playerHeightClass="h-[282px]"
            />

            {/* Bottom 3 Rich Cards filling remaining ~205px with zero blank voids */}
            <div className="grid flex-1 grid-cols-3 gap-3.5">
              <SpotlightCard accent="cyan" className="p-3.5" delay={0.05}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2 border-b border-sky-100 pb-1.5">
                    <span className="font-display text-[15px] font-extrabold text-sky-900">1. Pha Mapper</span>
                    <FileCode2 className="h-4 w-4 text-sky-600" />
                  </div>
                  <ul className="space-y-1.5 text-pretty-vi text-[12.8px] leading-snug text-slate-700">
                    <li>
                      • <strong>Đầu vào chuẩn:</strong> Đọc từng dòng ASCII từ các khối phân mảnh (<code>InputSplit</code>) trên HDFS.
                    </li>
                    <li>
                      • <strong>Lọc &amp; cắt trường:</strong> Loại mã lỗi <code>+9999</code>, tách ngày và chia nguyên nhiệt độ cho 10.
                    </li>
                  </ul>
                  <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-2.5 py-1 font-mono text-[11.5px] font-bold text-sky-800">
                    Xuất: &lt;&quot;01-01-1907&quot;, -13&gt;
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="p-3.5" delay={0.1}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2 border-b border-orange-100 pb-1.5">
                    <span className="font-display text-[15px] font-extrabold text-orange-900">2. Pha Shuffle &amp; Sort</span>
                    <Shuffle className="h-4 w-4 text-orange-600" />
                  </div>
                  <ul className="space-y-1.5 text-pretty-vi text-[12.8px] leading-snug text-slate-700">
                    <li>
                      • <strong>Cơ chế gom nhóm:</strong> Dồn các lần đo sáng, chiều, tối có cùng Khóa ngày về chung danh sách.
                    </li>
                    <li>
                      • <strong>Thiếu sót lớn:</strong> Bài báo <strong>không đặc tả cặp &lt;Key, Value&gt;</strong> cho vòng lặp gom cụm lai.
                    </li>
                  </ul>
                  <div className="rounded-lg border border-orange-200 bg-orange-50/70 px-2.5 py-1 font-mono text-[11.5px] font-bold text-orange-800">
                    Gom: &lt;&quot;01-01-1907&quot;, [-13, -11, -16]&gt;
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard accent="emerald" className="p-3.5" delay={0.15}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2 border-b border-emerald-100 pb-1.5">
                    <span className="font-display text-[15px] font-extrabold text-emerald-900">3. Pha Reducer &amp; Xuất</span>
                    <Cpu className="h-4 w-4 text-emerald-600" />
                  </div>
                  <ul className="space-y-1.5 text-pretty-vi text-[12.8px] leading-snug text-slate-700">
                    <li>
                      • <strong>Tính cực đại:</strong> Quét danh sách nhiệt độ theo từng ngày để lấy <code>MAX</code> và ghi ra tệp kết quả.
                    </li>
                    <li>
                      • <strong>Mâu thuẫn thiết kế:</strong> Không mô tả cách Reducer hợp nhất tâm cụm từ nhiều Mapper phân tán.
                    </li>
                  </ul>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 font-mono text-[11.5px] font-bold text-emerald-800">
                    part-0001: &lt;&quot;01-01-1907&quot;, -11°C&gt;
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </>
        ) : (
          <div className="grid flex-1 grid-cols-12 gap-4">
            {/* Left 7 Cols: 3 Discrepancies + Missing Key-Value Specification */}
            <SpotlightCard accent="slate" className="col-span-7 flex flex-col justify-between p-4" delay={0.05}>
              <div className="flex flex-1 flex-col justify-between gap-3">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2 font-display text-[15px] font-extrabold text-rose-800">
                  <ArrowRightLeft className="h-4 w-4 text-rose-600" />
                  <span>Đối chứng Lời mô tả ↔ Ảnh thật Fig. 4 &amp; Thiếu đặc tả MapReduce</span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2.5">
                  {DIFF_ITEMS.map((d) => (
                    <div key={d.aspect} className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
                      <div className="mb-1.5 font-display text-[14px] font-extrabold text-slate-900">{d.aspect}</div>
                      <div className="grid grid-cols-2 gap-2.5 text-[12.5px] leading-snug">
                        <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-slate-800">
                          <strong className="text-amber-900">Lời trong bài:</strong> {d.paperSays}
                        </div>
                        <div className="rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-2 text-slate-800">
                          <strong className="text-sky-900">Kiểm chứng thật:</strong> {d.fig4Shows}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.8px] leading-snug text-rose-950">
                  <strong>Kết luận Kiểm chứng Kiến trúc:</strong> Bài báo mới dừng ở mức tiền xử lý lọc cặp <code>(Ngày, Nhiệt độ)</code> trên 1 máy đơn nút, chưa cung cấp đặc tả MapReduce phân tán cho vòng lặp gom cụm.
                </div>
              </div>
            </SpotlightCard>

            {/* Right 5 Cols: BufferedReader Flaw + Truncation + Single Laptop Proof */}
            <div className="col-span-5 flex flex-col justify-between gap-3.5">
              <SpotlightCard accent="crimson" className="flex-1 p-4" delay={0.1}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center gap-2 border-b border-rose-100 pb-1.5 font-display text-[14.5px] font-extrabold text-rose-900">
                    <ServerCrash className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>Lỗi Kiến trúc: Lạm dụng Java BufferedReader</span>
                  </div>
                  <p className="text-pretty-vi text-[13px] leading-relaxed text-slate-700">
                    Đọc tệp bằng <code>Java BufferedReader</code> thay vì <code>InputFormat</code> chuẩn Hadoop làm <strong>phá vỡ hoàn toàn cơ chế phân mảnh song song (InputSplit)</strong> của HDFS và dễ gây tràn RAM (<code>OutOfMemoryError</code>) trên từng node khi xử lý Big Data thật.
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard accent="ember" className="p-4" delay={0.14}>
                <div className="flex items-center gap-2 border-b border-orange-100 pb-1.5 font-display text-[14.5px] font-extrabold text-orange-900">
                  <AlertOctagon className="h-4 w-4 shrink-0 text-orange-600" />
                  <span>Cắt cụt phần lẻ .9°C (Phép chia nguyên int / 10)</span>
                </div>
                <div className="mt-2.5 rounded-lg border border-orange-200 bg-white px-3 py-2 text-center font-mono text-[14px] font-extrabold text-slate-900">
                  -0139 ÷ 10 = <span className="text-rose-600">-13°C</span>{' '}
                  <span className="text-[12px] font-semibold text-slate-500">(mất hẳn -0.9°C)</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-snug text-slate-600">
                  Làm tròn kiểu số nguyên khiến nhiệt độ cực trị bị sai lệch gần 1°C so với chuẩn NCDC thập phân.
                </p>
              </SpotlightCard>

              <SpotlightCard accent="cyan" className="flex-1 p-4" delay={0.18}>
                <div className="flex h-full flex-col justify-between gap-2">
                  <div className="flex items-center gap-2 border-b border-sky-100 pb-1.5 font-display text-[14.5px] font-extrabold text-sky-900">
                    <Laptop className="h-4 w-4 shrink-0 text-sky-600" />
                    <span>Bằng chứng chạy 1 Laptop cá nhân (Single-Node)</span>
                  </div>
                  <p className="text-pretty-vi text-[13px] leading-relaxed text-slate-700">
                    Ảnh chụp trình soạn thảo <code>gedit</code> trên Ubuntu (Fig. 4) để lộ đường dẫn <code>/home/nav/Downloads/...</code> cùng <strong>biểu tượng pin laptop 48%</strong> — xác nhận chế độ giả phân tán trên 1 máy duy nhất.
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
