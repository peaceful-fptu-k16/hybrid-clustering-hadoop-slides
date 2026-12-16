import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

/* Exact NCDC 1907 Kuopio byte tokens aligned 1:1 with SVG highlight geometry */
const TOKENS = [
  { text: '0053', x: 42, w: 46, startF: 0, highlight: false, col: '#64748B' },
  { text: '029170', x: 92, w: 70, startF: 10, highlight: true, col: '#0284C7', tag: 'USAF 5–10' },
  { text: '99999', x: 166, w: 56, startF: 0, highlight: false, col: '#64748B' },
  { text: '19070101', x: 226, w: 92, startF: 60, highlight: true, col: '#7C3AED', tag: 'Date 16–23' },
  { text: '06004', x: 322, w: 56, startF: 0, highlight: false, col: '#64748B' },
  { text: '+62900+027667', x: 382, w: 148, startF: 110, highlight: true, col: '#059669', tag: 'Lat/Lon 29–41' },
  { text: 'FM-12+010299999V0201601N00729999999N999999', x: 534, w: 446, startF: 0, highlight: false, col: '#64748B' },
  { text: '-0139', x: 984, w: 62, startF: 165, highlight: true, col: '#EA580C', tag: 'Temp 88–92' },
  { text: '1', x: 1050, w: 28, startF: 210, highlight: true, col: '#D97706', tag: 'Q 93' },
  { text: '...', x: 1082, w: 38, startF: 0, highlight: false, col: '#94A3B8' },
];

const FIELDS = [
  { label: 'USAF Station (5–10)', val: '029170 (Kuopio)', x: 24, w: 208, startF: 10, col: '#0284C7', bg: '#F0F9FF' },
  { label: 'Date YYYYMMDD (16–23)', val: '19070101 (01/01)', x: 247, w: 215, startF: 60, col: '#7C3AED', bg: '#F5F3FF' },
  { label: 'Lat / Lon (29–41)', val: '+62.900 / +27.667', x: 477, w: 218, startF: 110, col: '#059669', bg: '#ECFDF5' },
  { label: 'Air Temp (88–92)', val: '-0139 → -13.9 °C', x: 710, w: 222, startF: 165, col: '#EA580C', bg: '#FFF7ED' },
  { label: 'Quality Code (93)', val: '1 (Passed Check)', x: 947, w: 209, startF: 210, col: '#D97706', bg: '#FFFBEB' },
];

export const NCDCByteScanner25D: React.FC = () => {
  const frame = useCurrentFrame();

  /* Single-shot left-to-right byte scan settling cleanly with all 5 unlocked */
  const scanX = interpolate(frame, [5, 225], [88, 1082], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scanDone = frame >= 225;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 320" width="100%" height="100%">
        <defs>
          <linearGradient id="lightLaser" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#0284C7" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <text x="24" y="30" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Bộ Quét Byte Cố Định Độ Dài — Bản ghi ASCII Trạm 029170 (NCDC 1907)
        </text>
        <rect x="862" y="11" width="294" height="28" rx="14" fill="#F0F9FF" stroke="#BAE6FD" />
        <text x="1009" y="29" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Control (60B) + Mandatory (45B)
        </text>

        {/* Raw ASCII Stream Strip */}
        <rect x="24" y="52" width="1132" height="84" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* Aligned Token Boxes & Exact Text Spans */}
        {TOKENS.map((t, idx) => {
          const active = t.highlight && frame >= t.startF;
          return (
            <g key={idx}>
              {t.highlight && (
                <>
                  <rect
                    x={t.x}
                    y="62"
                    width={t.w}
                    height="56"
                    rx="7"
                    fill={t.col}
                    fillOpacity={active ? 0.14 : 0.04}
                    stroke={t.col}
                    strokeOpacity={active ? 0.9 : 0.3}
                    strokeWidth="1.6"
                  />
                  <text
                    x={t.x + t.w / 2}
                    y="75"
                    textAnchor="middle"
                    fill={t.col}
                    fontSize="8.5"
                    fontFamily='"JetBrains Mono", monospace'
                    fontWeight="800"
                    opacity={active ? 1 : 0.55}
                  >
                    {t.tag}
                  </text>
                </>
              )}
              <text
                x={t.x + t.w / 2}
                y="102"
                textAnchor="middle"
                fill={t.highlight ? (active ? '#0F172A' : '#334155') : '#64748B'}
                fontSize="14.5"
                fontFamily='"JetBrains Mono", monospace'
                fontWeight={t.highlight ? '800' : '600'}
              >
                {t.text}
              </text>
            </g>
          );
        })}

        {/* Single-shot Scanner Beam */}
        {!scanDone && (
          <g>
            <line x1={scanX} y1="46" x2={scanX} y2="144" stroke="url(#lightLaser)" strokeWidth="3.5" />
            <circle cx={scanX} cy="52" r="4.5" fill="#0284C7" />
          </g>
        )}

        {/* 5 Decoded White Cards */}
        {FIELDS.map((f) => {
          const unlocked = frame >= f.startF;
          const fade = unlocked ? interpolate(frame, [f.startF, f.startF + 14], [0.5, 1], { extrapolateRight: 'clamp' }) : 0.38;
          return (
            <g key={f.label} transform={`translate(${f.x}, 160)`} opacity={fade}>
              <rect
                x="0"
                y="0"
                width={f.w}
                height="138"
                rx="16"
                fill={unlocked ? f.bg : '#F8FAFC'}
                stroke={unlocked ? f.col : '#E2E8F0'}
                strokeWidth={unlocked ? 1.8 : 1.2}
              />
              <circle cx="20" cy="22" r="5" fill={f.col} />
              <text x="32" y="26" fill="#475569" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
                {f.label}
              </text>
              <text x="14" y="68" fill="#0F172A" fontSize="15" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {f.val}
              </text>
              <line x1="14" y1="88" x2={f.w - 14} y2="88" stroke="rgba(15,23,42,0.08)" />
              <text x="14" y="114" fill={unlocked ? f.col : '#94A3B8'} fontSize="11" fontWeight="700">
                {unlocked ? '✓ Đã giải mã chính xác' : '○ Đang chờ vị trí byte...'}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
