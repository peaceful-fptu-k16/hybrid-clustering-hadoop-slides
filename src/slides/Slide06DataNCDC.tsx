import React from 'react';
import { Player } from '@remotion/player';
import { Calendar, MapPin, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { SpotlightCard, SpotlightAccent } from '../components/SpotlightCard';
import { NCDCByteScanner25D } from '../remotion/compositions/NCDCByteScanner25D';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
  isPlaying: boolean;
}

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
    iconCls: 'text-cyan-300 bg-cyan-500/20',
  },
  {
    icon: Calendar,
    label: 'Mapper Key (16–23)',
    value: '1907-01-01',
    sub: 'Dữ liệu NCDC lưu theo giờ từ 1901',
    accent: 'violet',
    iconCls: 'text-violet-300 bg-violet-500/20',
  },
  {
    icon: ThermometerSnowflake,
    label: 'Mapper Value (88–92)',
    value: '-0139 → -13.9°C',
    sub: 'Code Java chia nguyên /10 thành -13',
    accent: 'ember',
    iconCls: 'text-orange-300 bg-orange-500/20',
  },
  {
    icon: ShieldCheck,
    label: 'Bộ lọc Quality (93)',
    value: 'Code = 1 (Hợp lệ)',
    sub: 'Loại bản ghi 9999 & mã lỗi thiếu',
    accent: 'emerald',
    iconCls: 'text-emerald-300 bg-emerald-500/20',
  },
];

export const Slide06DataNCDC: React.FC<Props> = ({ slide, totalSlides, isPlaying }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="flex h-full flex-col justify-between gap-3.5">
        {/* Top Byte Scanner */}
        <div className="telemetry-stage-frame overflow-hidden p-1.5">
          <div className="h-[296px] w-full">
            <Player
              component={NCDCByteScanner25D}
              durationInFrames={270}
              compositionWidth={1180}
              compositionHeight={320}
              fps={30}
              loop
              autoPlay={isPlaying}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Proportional Byte Structure Strip */}
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#080F20]/85 p-2 backdrop-blur-md">
          <div className="flex w-[44%] items-center justify-between rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-2">
            <span className="font-mono text-[11px] font-extrabold text-cyan-200">CONTROL DATA SECTION</span>
            <span className="font-mono text-[11px] font-bold text-cyan-300">60 Bytes (Pos 1–60)</span>
          </div>
          <div className="flex w-[34%] items-center justify-between rounded-xl border border-orange-400/35 bg-orange-500/15 px-3.5 py-2">
            <span className="font-mono text-[11px] font-extrabold text-orange-200">MANDATORY DATA</span>
            <span className="font-mono text-[11px] font-bold text-orange-300">45 Bytes (61–105)</span>
          </div>
          <div className="flex flex-1 items-center justify-between rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2">
            <span className="font-mono text-[11px] font-extrabold text-slate-200">ADDITIONAL</span>
            <span className="font-mono text-[11px] font-bold text-slate-400">Var Length (106+)</span>
          </div>
        </div>

        {/* Bottom 4 Sensor Readout Tiles */}
        <div className="grid flex-1 grid-cols-4 gap-3.5">
          {READOUTS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <SpotlightCard key={r.label} accent={r.accent} className="p-3.5" delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      {r.label}
                    </span>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.iconCls}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="font-mono text-[16px] font-extrabold text-white">{r.value}</div>
                  <div className="text-[11px] leading-snug text-slate-400">{r.sub}</div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SlideChrome>
  );
};
