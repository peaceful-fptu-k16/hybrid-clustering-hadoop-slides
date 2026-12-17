import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const TOKENS = [
  { text: '0053', x: 38, w: 46, startF: 0, highlight: false, col: '#64748B' },
  { text: '029170', x: 88, w: 72, startF: 10, highlight: true, col: '#0284C7', tag: 'Mã trạm' },
  { text: '99999', x: 164, w: 56, startF: 0, highlight: false, col: '#64748B' },
  { text: '19070101', x: 224, w: 94, startF: 60, highlight: true, col: '#7C3AED', tag: 'Ngày ★' },
  { text: '06004', x: 322, w: 56, startF: 0, highlight: false, col: '#64748B' },
  { text: '+62900+027667', x: 382, w: 148, startF: 110, highlight: true, col: '#059669', tag: 'Tọa độ' },
  { text: 'FM-12+010299999V0201601N00729999999N999999', x: 534, w: 444, startF: 0, highlight: false, col: '#64748B' },
  { text: '-0139', x: 982, w: 64, startF: 165, highlight: true, col: '#EA580C', tag: 'Nhiệt độ ★' },
  { text: '1', x: 1050, w: 32, startF: 210, highlight: true, col: '#D97706', tag: 'Mã ★' },
  { text: '...', x: 1086, w: 36, startF: 0, highlight: false, col: '#94A3B8' },
];

const FIELDS = [
  {
    label: 'Vị trí 5–10 · Mã trạm',
    val: '029170 (Kuopio)',
    note: 'Không đưa vào Mapper',
    used: false,
    x: 22,
    w: 210,
    startF: 10,
    col: '#0284C7',
    bg: '#F0F9FF',
    beamX: 124,
  },
  {
    label: 'Vị trí 16–23 · Ngày đo',
    val: '01/01/1907',
    note: '★ Mapper giữ làm KHÓA (Key)',
    used: true,
    x: 246,
    w: 218,
    startF: 60,
    col: '#7C3AED',
    bg: '#F5F3FF',
    beamX: 271,
  },
  {
    label: 'Vị trí 29–41 · Tọa độ',
    val: '+62.9°N / +27.6°E',
    note: 'Không đưa vào Mapper',
    used: false,
    x: 478,
    w: 216,
    startF: 110,
    col: '#059669',
    bg: '#ECFDF5',
    beamX: 456,
  },
  {
    label: 'Vị trí 88–92 · Nhiệt độ',
    val: '-0139 → -13.9°C',
    note: '★ Mapper giữ làm GIÁ TRỊ (/10)',
    used: true,
    x: 708,
    w: 226,
    startF: 165,
    col: '#EA580C',
    bg: '#FFF7ED',
    beamX: 1014,
  },
  {
    label: 'Vị trí 93 · Chất lượng',
    val: 'Mã = 1 (Đạt chuẩn)',
    note: '★ Dùng để lọc bỏ dòng lỗi',
    used: true,
    x: 948,
    w: 210,
    startF: 210,
    col: '#D97706',
    bg: '#FFFBEB',
    beamX: 1066,
  },
];

export const NCDCByteScanner25D: React.FC = () => {
  const frame = useCurrentFrame();

  const scanX = interpolate(frame, [5, 225], [86, 1082], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scanDone = frame >= 225;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 320" width="100%" height="100%">
        <text x="22" y="28" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Mô hình Bóc Tách 2.5D: Từ 1 Dòng Văn Bản Thô NCDC → Cặp (Ngày, Nhiệt Độ)
        </text>
        <rect x="836" y="9" width="322" height="28" rx="14" fill="#FFF7ED" stroke="#FDBA74" />
        <text x="997" y="27" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontWeight="800">
          ★ Chỉ trích đúng 3 vùng đánh dấu sao cho Mapper
        </text>

        {/* 2.5D Extruded ASCII Tape Ribbon */}
        <rect x="22" y="54" width="1136" height="78" rx="16" fill="#94A3B8" />
        <rect x="22" y="48" width="1136" height="78" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

        {TOKENS.map((t, idx) => {
          const active = t.highlight && frame >= t.startF;
          return (
            <g key={idx}>
              {t.highlight && (
                <>
                  <rect
                    x={t.x}
                    y="57"
                    width={t.w}
                    height="58"
                    rx="8"
                    fill={t.col}
                    fillOpacity={active ? 0.16 : 0.05}
                    stroke={t.col}
                    strokeOpacity={active ? 0.95 : 0.3}
                    strokeWidth="1.8"
                  />
                  <text
                    x={t.x + t.w / 2}
                    y="71"
                    textAnchor="middle"
                    fill={t.col}
                    fontSize="9"
                    fontWeight="800"
                    opacity={active ? 1 : 0.6}
                  >
                    {t.tag}
                  </text>
                </>
              )}
              <text
                x={t.x + t.w / 2}
                y="98"
                textAnchor="middle"
                fill={t.highlight ? '#0F172A' : '#64748B'}
                fontSize="14"
                fontFamily='"JetBrains Mono", monospace'
                fontWeight={t.highlight ? '800' : '600'}
              >
                {t.text}
              </text>
            </g>
          );
        })}

        {/* Single-shot Scanner Head */}
        {!scanDone && (
          <g>
            <line x1={scanX} y1="42" x2={scanX} y2="134" stroke="#0284C7" strokeWidth="3.5" />
            <circle cx={scanX} cy="48" r="5" fill="#0284C7" />
          </g>
        )}

        {/* Projection Beams + 5 Extruded 2.5D Decoded Blocks */}
        {FIELDS.map((f) => {
          const unlocked = frame >= f.startF;
          const fade = unlocked ? interpolate(frame, [f.startF, f.startF + 14], [0.5, 1], { extrapolateRight: 'clamp' }) : 0.35;
          return (
            <g key={f.label} opacity={fade}>
              {/* 2.5D Projection Beam */}
              <path
                d={`M ${f.beamX} 128 C ${f.beamX} 145, ${f.x + f.w / 2} 145, ${f.x + f.w / 2} 164`}
                fill="none"
                stroke={f.col}
                strokeWidth={f.used ? 2.4 : 1.5}
                strokeDasharray={f.used ? undefined : '4 4'}
              />

              <g transform={`translate(${f.x}, 164)`}>
                {/* 3D Extruded Bottom Lip */}
                <rect x="0" y="6" width={f.w} height="134" rx="16" fill={unlocked ? f.col : '#CBD5E1'} />
                <rect
                  x="0"
                  y="0"
                  width={f.w}
                  height="134"
                  rx="16"
                  fill={unlocked ? f.bg : '#FFFFFF'}
                  stroke={unlocked ? f.col : '#CBD5E1'}
                  strokeWidth={f.used ? 2 : 1.4}
                />
                <text x="14" y="25" fill="#475569" fontSize="10.5" fontWeight="800">
                  {f.label}
                </text>
                <text x="14" y="62" fill="#0F172A" fontSize="15.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                  {f.val}
                </text>
                <rect
                  x="12"
                  y="86"
                  width={f.w - 24}
                  height="32"
                  rx="8"
                  fill={f.used ? '#FFFFFF' : 'rgba(255,255,255,0.65)'}
                  stroke={f.used ? f.col : '#E2E8F0'}
                />
                <text
                  x={f.w / 2}
                  y="106"
                  textAnchor="middle"
                  fill={f.used ? f.col : '#64748B'}
                  fontSize="10.5"
                  fontWeight="800"
                >
                  {f.note}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
