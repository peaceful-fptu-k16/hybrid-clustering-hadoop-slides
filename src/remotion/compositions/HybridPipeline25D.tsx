import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const NODES = [
  { step: '01', title: 'Nạp NCDC 1907', sub: '1.095 bản ghi', col: '#0284C7', bg: '#F0F9FF', x: 24, startF: 0 },
  { step: '02', title: 'Chạy k-means', sub: '5 tháng (444)', col: '#0284C7', bg: '#F0F9FF', x: 214, startF: 45 },
  { step: '03', title: 'Cổng Kiểm tra', sub: 'Thiếu 7 tháng?', col: '#7C3AED', bg: '#F5F3FF', x: 404, startF: 90 },
  { step: '04', title: 'Hierarchical', sub: '8 tháng (735)', col: '#059669', bg: '#ECFDF5', x: 594, startF: 135 },
  { step: '05', title: 'HashMap Dedup', sub: 'Khử T02 (−84)', col: '#EA580C', bg: '#FFF7ED', x: 784, startF: 180, warn: true },
  { step: '06', title: 'Đủ 12 Cụm', sub: 'F₁ = 0.90 · 11s', col: '#059669', bg: '#ECFDF5', x: 974, startF: 220 },
];

export const HybridPipeline25D: React.FC = () => {
  const frame = useCurrentFrame();

  const skipLoopProgress = interpolate(frame, [105, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 355" width="100%" height="100%">
        <text x="24" y="32" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Quy trình Thuật toán Lai 6 Bước từng Pha — Tuần tự + Khử trùng HashMap (Mục 4.2)
        </text>
        <rect x="868" y="13" width="288" height="28" rx="14" fill="#FFFBEB" stroke="#FCD34D" />
        <text x="1012" y="31" textAnchor="middle" fill="#B45309" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Chạy tuần tự 5s + 9s → 11s
        </text>

        {/* Bus Conduits */}
        <line x1="110" y1="168" x2="1065" y2="168" stroke="#E2E8F0" strokeWidth="4" />

        {NODES.slice(0, 5).map((n, i) => {
          const next = NODES[i + 1];
          const prog = interpolate(frame, [next.startF - 25, next.startF], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (prog <= 0) return null;
          return (
            <line
              key={n.step}
              x1={n.x + 176}
              y1="168"
              x2={n.x + 176 + (next.x - (n.x + 176)) * prog}
              y2="168"
              stroke={next.col}
              strokeWidth="4"
            />
          );
        })}

        {/* Skip Arrow */}
        <g opacity={skipLoopProgress}>
          <path
            d="M 490 250 Q 590 314 690 250"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.4"
            strokeDasharray="6 5"
          />
          <rect x="502" y="280" width="176" height="26" rx="13" fill="#F5F3FF" stroke="#DDD6FE" />
          <text x="590" y="297" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="700">
            Bỏ qua pass k-means cũ
          </text>
        </g>

        {/* 6 Light Step Cards */}
        {NODES.map((n) => {
          const unlocked = frame >= n.startF;
          return (
            <g key={n.step} transform={`translate(${n.x}, 70)`} opacity={unlocked ? 1 : 0.35}>
              <rect
                x="0"
                y="0"
                width="176"
                height="176"
                rx="18"
                fill={unlocked ? n.bg : '#F8FAFC'}
                stroke={n.col}
                strokeOpacity={unlocked ? 0.85 : 0.3}
                strokeWidth={unlocked ? 2 : 1.2}
              />
              <rect x="16" y="16" width="52" height="26" rx="8" fill="#FFFFFF" stroke={n.col} strokeOpacity="0.35" />
              <text x="42" y="33" textAnchor="middle" fill={n.col} fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                B{n.step}
              </text>

              {n.warn && (
                <rect x="76" y="16" width="84" height="26" rx="8" fill="#FFE4E6" stroke="#FDA4AF" />
              )}
              {n.warn && (
                <text x="118" y="33" textAnchor="middle" fill="#BE123C" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                  LOCAL RAM
                </text>
              )}

              <text x="16" y="82" fill="#0F172A" fontSize="14" fontWeight="800">
                {n.title}
              </text>
              <rect x="16" y="106" width="144" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
              <text x="88" y="133" textAnchor="middle" fill={n.col} fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {n.sub}
              </text>
            </g>
          );
        })}

        <text x="590" y="340" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Thực chất là kết hợp đầu ra 2 thuật toán bằng Java HashMap — chưa phải MapReduce phân cụm lặp phân tán
        </text>
      </svg>
    </AbsoluteFill>
  );
};
