import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const ASCII_SAMPLE = '0053029170999991907010106004+62900+027667FM-12+010299999V0201601N00729999999N999999999-01391...';

const FIELDS = [
  { label: 'USAF Station (5–10)', val: '029170 (Kuopio)', x: 28, w: 205, startF: 18, endF: 75, col: '#38BDF8', hlX: 96, hlW: 66 },
  { label: 'Date YYYYMMDD (16–23)', val: '19070101 (01/01)', x: 248, w: 215, startF: 75, endF: 132, col: '#A78BFA', hlX: 202, hlW: 94 },
  { label: 'Lat / Lon (29–41)', val: '+62.900 / +27.667', x: 478, w: 215, startF: 132, endF: 188, col: '#34D399', hlX: 356, hlW: 158 },
  { label: 'Air Temp (88–92)', val: '-0139 → -13.9 °C', x: 708, w: 220, startF: 188, endF: 235, col: '#FB923C', hlX: 988, hlW: 64 },
  { label: 'Quality Code (93)', val: '1 (Passed Check)', x: 943, w: 209, startF: 218, endF: 255, col: '#FBBF24', hlX: 1054, hlW: 24 },
];

export const NCDCByteScanner25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 270;

  const scanX = interpolate(loop, [12, 248], [46, 1110], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 320" width="100%" height="100%">
        <defs>
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <text x="28" y="32" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          Bộ Quét Byte Cố Định Độ Dài — Bản ghi Trạm 029170 (NCDC 1907)
        </text>
        <rect x="860" y="13" width="292" height="28" rx="14" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.4)" />
        <text x="1006" y="31" textAnchor="middle" fill="#7DD3FC" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Control (60B) + Mandatory (45B)
        </text>

        {/* ASCII Stream Strip */}
        <rect x="28" y="54" width="1124" height="82" rx="14" fill="rgba(7,13,29,0.94)" stroke="rgba(255,255,255,0.14)" />

        {/* Dynamic Segment Highlights */}
        {FIELDS.map((f) => {
          const active = loop >= f.startF;
          return (
            <rect
              key={f.label}
              x={f.hlX}
              y="66"
              width={f.hlW}
              height="56"
              rx="6"
              fill={f.col}
              fillOpacity={active ? 0.24 : 0.05}
              stroke={f.col}
              strokeOpacity={active ? 0.85 : 0.2}
              strokeWidth="1.5"
            />
          );
        })}

        <text x="48" y="101" fill="#E2E8F0" fontSize="15" fontFamily='"JetBrains Mono", monospace' fontWeight="700" letterSpacing="0.5">
          {ASCII_SAMPLE}
        </text>

        {/* Moving Laser Scan Beam */}
        <line x1={scanX} y1="46" x2={scanX} y2="146" stroke="url(#beamGrad)" strokeWidth="4" />
        <circle cx={scanX} cy="54" r="5" fill="#38BDF8" />

        {/* 5 Decoded Telemetry Cards */}
        {FIELDS.map((f) => {
          const unlocked = loop >= f.startF;
          const fade = unlocked ? interpolate(loop, [f.startF, f.startF + 14], [0.45, 1], { extrapolateRight: 'clamp' }) : 0.32;
          return (
            <g key={f.label} transform={`translate(${f.x}, 162)`} opacity={fade}>
              <rect
                x="0"
                y="0"
                width={f.w}
                height="134"
                rx="16"
                fill="rgba(11,18,36,0.9)"
                stroke={unlocked ? f.col : 'rgba(255,255,255,0.1)'}
                strokeWidth={unlocked ? 2 : 1}
              />
              <rect x="14" y="14" width="10" height="10" rx="5" fill={f.col} />
              <text x="32" y="23" fill="#94A3B8" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
                {f.label}
              </text>
              <text x="14" y="66" fill="#FFFFFF" fontSize="15" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {f.val}
              </text>
              <line x1="14" y1="86" x2={f.w - 14} y2="86" stroke="rgba(255,255,255,0.08)" />
              <text x="14" y="110" fill={unlocked ? f.col : '#64748B'} fontSize="11" fontWeight="700">
                {unlocked ? '● Đã trích xuất trường chuẩn' : '○ Đang chờ laser quét...'}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
