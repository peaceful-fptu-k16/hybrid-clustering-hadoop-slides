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
  sub: string;
  accent: SpotlightAccent;
  iconCls: string;
}[] = [
  {
    icon: MapPin,
    label: 'Nguồn thu thập',
    value: 'Trạm 029170 · Phần Lan',
    sub: 'Hệ thống 20.000 trạm khí tượng NCDC từ 1901',
    accent: 'cyan',
    iconCls: 'text-sky-700 bg-sky-100',
  },
  {
    icon: Calendar,
    label: 'Trường dùng #1 (Khóa)',
    value: 'Ngày 01/01/1907',
    sub: 'Cắt từ vị trí ký tự 16 đến 23 (8 ký tự)',
    accent: 'violet',
    iconCls: 'text-violet-700 bg-violet-100',
  },
  {
    icon: ThermometerSnowflake,
    label: 'Trường dùng #2 (Giá trị)',
    value: '-0139 → -13.9°C',
    sub: 'NCDC nhân 10 để lưu số nguyên có dấu',
    accent: 'ember',
    iconCls: 'text-orange-700 bg-orange-100',
  },
  {
    icon: ShieldCheck,
    label: 'Trường dùng #3 (Bộ lọc)',
    value: 'Quality Code = 1',
    sub: 'Loại bỏ dòng thiếu nhiệt độ (+9999)',
    accent: 'emerald',
    iconCls: 'text-emerald-700 bg-emerald-100',
  },
];

export const Slide06DataNCDC: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top 2.5D Exploded Byte Ribbon */}
        <InteractiveSimulationStage
          component={NCDCByteScanner25D}
          durationInFrames={270}
          compositionWidth={1180}
          compositionHeight={320}
          isPlaying={isPlaying}
          steps={BYTE_STEPS}
          playerHeightClass="h-[250px]"
        />

        {/* Intuitive 3-Part Record Structure */}
        <div className="surface-card flex items-center gap-2 p-1.5">
          <div className="flex w-[44%] items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5">
            <span className="text-[11px] font-extrabold text-sky-900">1. Vùng Điều khiển (Trạm, Ngày, Tọa độ)</span>
            <span className="font-mono text-[10.5px] font-extrabold text-sky-700">60 ký tự đầu (1–60)</span>
          </div>
          <div className="flex w-[35%] items-center justify-between rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5">
            <span className="text-[11px] font-extrabold text-orange-900">2. Vùng Bắt buộc (Gió, Mây, Nhiệt độ)</span>
            <span className="font-mono text-[10.5px] font-extrabold text-orange-700">45 ký tự (61–105)</span>
          </div>
          <div className="flex flex-1 items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
            <span className="text-[11px] font-extrabold text-slate-700">3. Vùng Phụ thêm</span>
            <span className="font-mono text-[10.5px] font-bold text-slate-500">106+</span>
          </div>
        </div>

        {/* Bottom 4 Clear 2.5D Summary Tiles */}
        <div className="grid flex-1 grid-cols-4 gap-3.5">
          {READOUTS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <SpotlightCard key={r.label} accent={r.accent} className="p-3" delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-wide text-slate-600">
                      {r.label}
                    </span>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.iconCls}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="font-display text-[15px] font-extrabold text-slate-900">{r.value}</div>
                  <div className="text-[11px] leading-snug text-slate-600">{r.sub}</div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
