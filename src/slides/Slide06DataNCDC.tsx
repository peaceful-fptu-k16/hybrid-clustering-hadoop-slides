import React from 'react';
import { Calendar, MapPin, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard, SpotlightAccent } from '../components/SpotlightCard';
import { InteractiveSimulationStage, SimStep } from '../components/InteractiveSimulationStage';
import { NCDCByteScanner25D } from '../remotion/compositions/NCDCByteScanner25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

const BYTE_STEPS: SimStep[] = [
  { id: 'usaf', label: '1. Mã trạm (5–10)', frame: 18, summary: 'Trạm 029170 Kuopio (Bỏ qua)', accentColor: '#0284C7' },
  { id: 'date', label: '2. Ngày đo ★', frame: 68, summary: '19070101 → Dùng làm Khóa (Key)', accentColor: '#7C3AED' },
  { id: 'geo', label: '3. Tọa độ (29–41)', frame: 120, summary: 'Vĩ độ & Kinh độ Phần Lan (Bỏ qua)', accentColor: '#059669' },
  { id: 'temp', label: '4. Nhiệt độ ★', frame: 175, summary: '-0139 → -13.9°C (Dùng làm Value)', accentColor: '#EA580C' },
  { id: 'qual', label: '5. Mã lọc ★', frame: 225, summary: 'Quality = 1 (Giữ lại bản ghi sạch)', accentColor: '#D97706' },
];

const READOUTS: {
  icon: typeof MapPin;
  label: string;
  value: string;
  desc: string;
  accent: SpotlightAccent;
  iconCls: string;
}[] = [
  {
    icon: MapPin,
    label: 'Nguồn & Định dạng ASCII cố định',
    value: 'Trạm 029170 · Kuopio (Phần Lan)',
    desc: 'Thuộc hệ thống ~20.000 trạm khí tượng NCDC từ năm 1901; mỗi bản ghi viết liền fixed-width không dùng dấu phẩy CSV hay JSON.',
    accent: 'cyan',
    iconCls: 'text-sky-700 bg-sky-100',
  },
  {
    icon: Calendar,
    label: 'Trường dùng #1 · Khóa (Key)',
    value: 'Ngày 01/01/1907 (Vị trí 16–23)',
    desc: 'Gồm đúng 8 ký tự chuẩn YYYYMMDD (19070101), được Mapper cắt bằng substring(15, 23) để gom nhóm dữ liệu theo ngày và tháng.',
    accent: 'violet',
    iconCls: 'text-violet-700 bg-violet-100',
  },
  {
    icon: ThermometerSnowflake,
    label: 'Trường dùng #2 · Giá trị (Value)',
    value: 'Nhiệt độ -0139 → -13.9°C (Vị trí 88–92)',
    desc: 'NCDC mã hóa 1 dấu (+/-) kèm 4 chữ số nhân 10 để lưu số nguyên có dấu; giá trị +9999 báo hiệu lỗi khuyết cảm biến cần loại bỏ.',
    accent: 'ember',
    iconCls: 'text-orange-700 bg-orange-100',
  },
  {
    icon: ShieldCheck,
    label: 'Trường dùng #3 · Bộ lọc Chất lượng',
    value: 'Quality Code = 1 (Vị trí 93)',
    desc: 'Nằm ngay liền sau trường nhiệt độ; Mapper chỉ giữ lại bản ghi đạt chuẩn có mã chất lượng thuộc tập hợp lệ {0, 1, 4, 5, 9}.',
    accent: 'emerald',
    iconCls: 'text-emerald-700 bg-emerald-100',
  },
];

export const Slide06DataNCDC: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2">
        {/* Top Full-Bleed Scanner: 1180x236 (ratio 5.0) fills ~99% width at h-[238px] — ZERO pillarbox! */}
        <InteractiveSimulationStage
          component={NCDCByteScanner25D}
          durationInFrames={270}
          compositionWidth={1180}
          compositionHeight={236}
          isPlaying={isPlaying}
          steps={BYTE_STEPS}
          playerHeightClass="h-[238px]"
        />

        {/* Compact 3-Segment Record Map */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          <div className="flex w-[44%] items-center justify-between rounded-lg border border-sky-200 bg-sky-50 px-3 py-1">
            <span className="text-[12px] font-extrabold text-sky-900">1. Control Section (Trạm, Ngày, Tọa độ)</span>
            <span className="font-mono text-[11px] font-extrabold text-sky-700">Byte 1–60 (60B)</span>
          </div>
          <div className="flex w-[36%] items-center justify-between rounded-lg border border-orange-200 bg-orange-50 px-3 py-1">
            <span className="text-[12px] font-extrabold text-orange-900">2. Mandatory Section (Gió, Mây, Nhiệt độ)</span>
            <span className="font-mono text-[11px] font-extrabold text-orange-700">Byte 61–105 (45B)</span>
          </div>
          <div className="flex flex-1 items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-1">
            <span className="text-[12px] font-extrabold text-slate-700">3. Additional Data</span>
            <span className="font-mono text-[11px] font-bold text-slate-500">Byte 106+</span>
          </div>
        </div>

        {/* Bottom 2x2 Wide Editorial Spec Grid (Replaces 4 cramped narrow columns!) */}
        <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2.5">
          {READOUTS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <SpotlightCard key={r.label} accent={r.accent} className="px-3.5 py-2.5" delay={idx * 0.05}>
                <div className="flex h-full items-start gap-3">
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.iconCls}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wide text-slate-500">
                        {r.label}
                      </span>
                    </div>
                    <div className="mt-0.5 font-display text-[14.5px] font-extrabold text-slate-900">{r.value}</div>
                    <p className="mt-1 text-pretty-vi text-[12px] leading-snug text-slate-700">{r.desc}</p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
