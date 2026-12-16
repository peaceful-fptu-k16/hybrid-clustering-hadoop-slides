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
  { id: 'usaf', label: '1. USAF (5–10)', frame: 18, summary: 'Trạm 029170 (Kuopio)', accentColor: '#0284C7' },
  { id: 'date', label: '2. Date (16–23)', frame: 68, summary: '19070101 (Mapper Key)', accentColor: '#7C3AED' },
  { id: 'geo', label: '3. Lat/Lon (29–41)', frame: 120, summary: '+62.900 / +27.667', accentColor: '#059669' },
  { id: 'temp', label: '4. Temp (88–92)', frame: 175, summary: '-0139 (-13.9°C)', accentColor: '#EA580C' },
  { id: 'qual', label: '5. Quality (93)', frame: 225, summary: 'Code = 1 (Hợp lệ)', accentColor: '#D97706' },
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
    label: 'Trạm & Tọa độ (5–41)',
    value: '029170 · Kuopio',
    sub: '+62.900°N / +27.667°E · Phần Lan',
    accent: 'cyan',
    iconCls: 'text-sky-600 bg-sky-100',
  },
  {
    icon: Calendar,
    label: 'Mapper Key (16–23)',
    value: '1907-01-01',
    sub: 'Dữ liệu NCDC lưu theo giờ từ 1901',
    accent: 'violet',
    iconCls: 'text-violet-600 bg-violet-100',
  },
  {
    icon: ThermometerSnowflake,
    label: 'Mapper Value (88–92)',
    value: '-0139 → -13.9°C',
    sub: 'Code Java chia nguyên /10 thành -13',
    accent: 'ember',
    iconCls: 'text-orange-600 bg-orange-100',
  },
  {
    icon: ShieldCheck,
    label: 'Bộ lọc Quality (93)',
    value: 'Code = 1 (Hợp lệ)',
    sub: 'Loại bản ghi 9999 & mã lỗi thiếu',
    accent: 'emerald',
    iconCls: 'text-emerald-600 bg-emerald-100',
  },
];

export const Slide06DataNCDC: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top Interactive 5-Zone Byte Scanner */}
        <InteractiveSimulationStage
          component={NCDCByteScanner25D}
          durationInFrames={270}
          compositionWidth={1180}
          compositionHeight={320}
          isPlaying={isPlaying}
          steps={BYTE_STEPS}
          playerHeightClass="h-[252px]"
        />

        {/* Proportional Byte Structure Strip */}
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-sm">
          <div className="flex w-[44%] items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5">
            <span className="font-mono text-[10.5px] font-extrabold text-sky-800">CONTROL DATA SECTION</span>
            <span className="font-mono text-[10.5px] font-bold text-sky-700">60 Bytes (1–60)</span>
          </div>
          <div className="flex w-[34%] items-center justify-between rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5">
            <span className="font-mono text-[10.5px] font-extrabold text-orange-800">MANDATORY DATA</span>
            <span className="font-mono text-[10.5px] font-bold text-orange-700">45 Bytes (61–105)</span>
          </div>
          <div className="flex flex-1 items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
            <span className="font-mono text-[10.5px] font-extrabold text-slate-700">ADDITIONAL</span>
            <span className="font-mono text-[10.5px] font-bold text-slate-500">Var (106+)</span>
          </div>
        </div>

        {/* Bottom 4 Sensor Readout Tiles */}
        <div className="grid flex-1 grid-cols-4 gap-3.5">
          {READOUTS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <SpotlightCard key={r.label} accent={r.accent} className="p-3" delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      {r.label}
                    </span>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.iconCls}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="font-mono text-[15.5px] font-extrabold text-slate-900">{r.value}</div>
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
